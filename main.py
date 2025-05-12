import mysql.connector
from jinja2 import Environment, FileSystemLoader
import pdfkit
import argparse
import os

# Parse command line argument for email
parser = argparse.ArgumentParser()
parser.add_argument('--email', required=True, help='User email')
args = parser.parse_args()
email = args.email

# MySQL connection (update with your real credentials)
conn = mysql.connector.connect(
    host="localhost",
    user="root",
    password="Tanaya",
    database="resume"
)

cursor = conn.cursor()

# Fetch resume data based on email
query = """
SELECT 
    cp.full_name AS name,
    cp.phone_no AS phone,
    cp.c_mail AS email,
    cr.education,
    cr.experience,
    cr.skills
FROM candidate_profile cp
JOIN candidate_resume cr ON cp.c_mail = cr.email
WHERE cp.c_mail = %s
"""
cursor.execute(query, (email,))
result = cursor.fetchone()

if not result:
    print("❌ No data found for email:", email)
    exit(1)

# Unpack and process data
name, phone, email, education, experience, skills_str = result
skills = [skill.strip() for skill in skills_str.split(',')]


# Load HTML template
env = Environment(loader=FileSystemLoader('.'))
template = env.get_template('temp.html')

html_out = template.render(
    name=name,
    email=email,
    phone=phone,
    education=education,
    experience=experience,
    skills=skills
)

# Set up PDF generation (Windows path needs to be raw string and double escaped)
config = pdfkit.configuration(wkhtmltopdf=r'C:\\Program Files\\wkhtmltopdf\\bin\\wkhtmltopdf.exe')

# Output file path
output_filename = f"generated_pdfs/{email}_resume.pdf"
os.makedirs("generated_pdfs", exist_ok=True)

# Generate PDF
pdfkit.from_string(html_out, output_filename, configuration=config)
print(f"✅ Resume PDF created successfully at {output_filename}")

cursor.close()
conn.close()
