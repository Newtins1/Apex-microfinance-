from flask import Flask, render_template, request, redirect, url_for
import mysql.connector

app = Flask(__name__)

db = mysql.connector.connect(

    host="localhost",
    user="root",
    port="3306",
    password="Jiggyman123$$$",
    database = "APEX"
)

@app.route('/', methods=["GET", "POST"])
def home():
    if request.method == "POST":
        name = request.form.get('name')
        dob = request.form.get('dob')
        nationality = request.form.get('nationality')
        country = request.form.get('country')
        email = request.form.get('email')
        phone = request.form.get('phone') + request.form.get('country-code')
        tenure = int(request.form.get('tenure'))
        loan_type = request.form.get('loan_type')
        amount = float(request.form.get('amount'))
        purpose = request.form.get('purpose')
        employment = request.form.get('employment')
        business_name = request.form.get('business_name')
        years_in_operation = int(request.form.get('years_in_operation'))
        bank_name = request.form.get('bank_name')
        income = request.form.get('income')
        cursor = db.cursor()
        cursor.execute("""INSERT INTO ELIGIBILITY
                        (name, email, nationality, amount, country, dob, 
                       phone, tenure, loan_type, purpose, employment,
                        business_name, years_in_operation, bank_name, income)
                         VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)""",
                           (name, email, nationality, amount, country, dob, phone, tenure,
                             loan_type, purpose, employment, business_name, years_in_operation, bank_name, income )
                         )
        db.commit()
        cursor.close()

        return  "Application submitted successfully!"

    return render_template("home.html")

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/how')
def how():
    return render_template('how.html')

@app.route('/resources')
def resources():
    return render_template('resources.html')

@app.route('/loanproducts')
def loanproducts():
    return render_template('loanproducts.html')

@app.route('/help')
def help():
    return render_template("help.html")

@app.route('/personalloan')
def personalloan():
    return render_template("personalloan.html")
if __name__ == "__main__":
    app.run(debug=True, port=5320)