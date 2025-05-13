
import mysql.connector
from jinja2 import Environment, FileSystemLoader
import pdfkit
import argparse
import os
import sys

parser = argparse.ArgumentParser()
parser.add_argument('--email', required=True, help='User email')
args = parser.parse_args()
email = args.email

# MySQL connection
conn = mysql.connector.connect(
    host="localhost",
    user="root",
    password="Tanaya",
    database="resume"
)
cursor = conn.cursor()

# Fetch data
query = """
SELECT 
    cp.full_name AS name,
    cp.phone_no AS phone,
    cp.c_mail AS email,
    cr.education,
    cr.experience,
    cr.skills
FROM candidate_profile cp
JOIN candidate_resume cr ON cp.c_mail = cr.c_mail
WHERE cp.c_mail = %s
"""
cursor.execute(query, (email,))
result = cursor.fetchone()

if not result:
    sys.exit("No data found")

# Prepare data
data = {
    "name": result[0],
    "phone": result[1],
    "email": result[2],
    "education": result[3],
    "experience": result[4],
    "skills": [skill.strip() for skill in result[5].split(',')],

}

# Jinja2 template
env = Environment(loader=FileSystemLoader('.'))  # folder = ./templates
template = env.get_template('temp.html')  # make sure this file exists

html = template.render(data)

# Ensure output dir
os.makedirs("output", exist_ok=True)

# Output path
output_path = f"output/resume_{email.replace('@', '_at_')}.pdf"
config = pdfkit.configuration(wkhtmltopdf=r'C:\Program Files\wkhtmltopdf\bin\wkhtmltopdf.exe')

# Generate PDF

pdfkit.from_string(html, output_path, configuration=config)
