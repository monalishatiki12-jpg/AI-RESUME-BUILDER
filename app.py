from flask import Flask,render_template,request,redirect,session,flash,send_file

from playwright.sync_api import sync_playwright

from io import BytesIO

import mysql.connector

from mysql.connector import IntegrityError

import os

print("APP STARTED")
app=Flask(__name__)
app.secret_key = "resume_builder_secret"
db=mysql.connector.connect(
    host="localhost",
    user="root",
    password="GiriBibhuti",
    database="RESUME_BUILDER"
)
cursor=db.cursor(buffered=True)




@app.route("/")
def index():
    return render_template("index.html")




@app.route("/signin", methods=["GET", "POST"])
def signin():
    if request.method == "POST":
        name = request.form["name"]
        email = request.form["email"]
        password = request.form["password"]

        query ="""
        INSERT INTO users (name, email, password)
        VALUES (%s, %s, %s)"""
        values = (name, email, password)
        try:
           cursor.execute(query, values)
           db.commit()
           flash("User Registered Successfully!")
           return redirect("/FORM")
        except IntegrityError:
            flash("User already Registered! Please login")
            return redirect("/login")
            
    return render_template("signin.html")



            
@app.route("/login",methods=["GET","POST"])
def login():
    if request.method=="POST":
        email=request.form["email"]
        password=request.form["password"]
        query="""
        SELECT * FROM users
        WHERE email=%s AND password=%s
        """
        values=(email,password)
        cursor.execute(query,values)
        users=cursor.fetchone()
        if users:
          session["email"]=email
          flash("Login Sucessful!")
          return redirect("/FORM")
        else:
           flash("Invalid Email or Password!")
           return redirect("/login")
    return render_template("login.html")




@app.route("/logout")
def logout():
    session.pop("email",None)
    return redirect("/")




@app.route("/FORM")
def form():
    if "email" not in session:
        return redirect("/login")

    email = session["email"]

    # Get logged-in user's ID
    query = "SELECT id FROM users WHERE email=%s"
    cursor.execute(query, (email,))
    user = cursor.fetchone()

    if not user:
        return redirect("/login")

    user_id = user[0]

    # Get latest saved resume
    query = """
        SELECT professional_summary, education, skills,
               projects, Certificates, interests
        FROM resume
        WHERE user_id=%s
        ORDER BY id DESC
        LIMIT 1
    """

    cursor.execute(query, (user_id,))
    resume = cursor.fetchone()

    # If no resume exists, open an empty form
    if not resume:
        return render_template("FORM.html")

    return render_template(
        "FORM.html",
        summary=resume[0],
        education=resume[1],
        skill=resume[2],
        project=resume[3],
        certificates=resume[4],
        interests=resume[5]
    )




@app.route("/generate_resume",methods=["POST"])
def generate_resume():
    if "email" not in session:
        return redirect("/login")
        
    email=session["email"]
        
    query="SELECT id FROM users WHERE email=%s"
    values=(email,)
    cursor.execute(query,values)
    user=cursor.fetchone()
    
    if not user:
        return redirect("/login")
    
    user_id=user[0]

    email=session["email"]
        
    summary=request.form.get("summary","")

    education=request.form.get("education","")
    
    skill=request.form.get("skill","")
    
    project = request.form.get("project", "")
    
    certificates = request.form.get("certificate", "")
    
    interests=request.form.get("interests","")
    
    query="""
        INSERT INTO resume
        (user_id,professional_summary,education,skills,projects,Certificates,interests)
        VALUES
        (%s,%s,%s,%s,%s,%s,%s)"""
    values=(user_id,summary,education,skill,project,certificates,interests)
    cursor.execute(query,values)
    db.commit()

    query="""
        SELECT professional_summary,education,skills,projects,Certificates,interests
        FROM resume
        WHERE user_id=%s
        ORDER BY id desc
        LIMIT 1"""
    cursor.execute(query,(user_id,))
    resume=cursor.fetchone()

    if not resume:
        return redirect("/FORM")
    
    return render_template(
        "resume.html",
        summary=resume[0],
        education=resume[1],
        skill=resume[2],
        project=resume[3],
        certificates=resume[4],
        interests=resume[5]
    ) 



@app.route("/download_pdf")
def download_pdf():

    if "email" not in session:
        return redirect("/login")

    email=session["email"]

    cursor=db.cursor(buffered=True)

    cursor.execute("""
        SELECT professional_summary,education,skills,projects,Certificates,interests
        FROM resume
        WHERE user_id=(
            SELECT id FROM users WHERE email=%s)
        ORDER BY id desc
        LIMIT 1""",(email,))

    resume=cursor.fetchone()
    cursor.close()

    if not resume:
        return "RESUME NOT FOUND",404

    html=render_template(
        "resume.html",
        summary=resume[0],
        education=resume[1],
        skill=resume[2],
        project=resume[3],
        certificates=resume[4],
        interests=resume[5]
    )

    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True)
        page=browser.new_page()
        
        page.set_content(html, wait_until="networkidle")
        page.emulate_media(media="print")

        css_path = os.path.join(
            app.root_path,
           "static",
           "css",
           "style.css"
        )

        with open(css_path, "r", encoding="utf-8") as f:
            css = f.read()

        page.add_style_tag(content=css)

        page.add_style_tag(content="""
            .res-butt {
                display: none !important;
            }
        """)

        pdf=page.pdf(
            format="A4",
            print_background=True,
            margin={
                "top":"15mm",
                "bottom":"15mm",
                "left":"15mm",
                "right":"15mm"
            }
        )
        browser.close()

    return send_file(
        BytesIO(pdf),
        mimetype="application/pdf",
        as_attachment=True,
        download_name="My_Resume.pdf"
    )



if __name__=="__main__":
    app.run(debug=True)






    