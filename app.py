from flask import Flask

# Initialize the Flask application
app = Flask(__name__)

# Define a route for the root URL
@app.route('/')
def hello_world():
    return '<h1>Hello, World!</h1><p>Welcome to my Flask app.</p>'

if __name__ == '__main__':
    # Run the application in debug mode for development
    app.run(debug=True)