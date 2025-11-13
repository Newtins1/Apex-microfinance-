from flask import Flask, render_template, request, redirect, url_for
app = Flask(__name__)

@app.route('/', methods=["GET", "POST"])
def home():
    return render_template("home.html")

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/ourwork')
def ourwork():
    return render_template('ourwork.html')

@app.route('/whyapex')
def whyapex():
    return render_template('whyapex.html')

@app.route('/getinvolved')
def getinvolved():
    return render_template('getinvolved.html')

@app.route('/help')
def help():
    return render_template("help.html")

@app.route('/personal-loan')
def personal-loan():
    return render_template("personal-loan.html")
if __name__ == "__main__":
    app.run(debug=True, port=5320)