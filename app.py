from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# simple storage (temporary)
users = []

@app.route("/")
def home():
    return "Welcome to My Shop Backend!"

@app.route("/products")
def products():
    return jsonify
(
    {
        "products": [
            {"id": 1, "name": "Sports Shoe", "price": 678},
            {"id": 2, "name": "Smart Watch", "price": 1500}
        ]
    }
    
)

# ✅ REGISTER API
@app.route("/register", methods=["POST"])
def register():
    data = request.json

    user = {
        "name": data["name"],
        "email": data["email"],
        "password": data["password"]
    }

    users.append(user)

    return jsonify({"message": "User registered successfully!"})


# ✅ LOGIN API
@app.route("/login", methods=["POST"])
def login():
    data = request.json

    for user in users:
        if user["email"] == data["email"] and user["password"] == data["password"]:
            return jsonify({"message": "Login successful!"})

    return jsonify({"message": "Invalid credentials"}), 401


if __name__ == "_main_":
    app.run(debug=True)