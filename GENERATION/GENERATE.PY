import mysql.connector
from jinja2 import Environment, FileSystemLoader
import pdfkit


conn = mysql.connector.connect(
    host="localhost",     
    user="root",  
    password="system", 
    database="candidates"
)

cursor = conn.cursor()


cursor.execute("SELECT name, email, phone, education, experience, skills FROM resume_data WHERE user_id = 1")
result = cursor.fetchone()


name, email, phone, education, experience, skills_str = result
skills = [skill.strip() for skill in skills_str.split(',')]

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

config = pdfkit.configuration(wkhtmltopdf=r"C:\Program Files\wkhtmltopdf\bin\wkhtmltopdf.exe")


pdfkit.from_string(html_out, 'resume.pdf', configuration=config)

print("✅ Resume PDF created successfully!")

cursor.close()
conn.close()
