from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token
from werkzeug.security import generate_password_hash, check_password_hash
from extensions import db
from models import User

auth_bp = Blueprint("auth", __name__, url_prefix="/auth")

@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return {"message": "Email and password required"}, 400

    existing = User.query.filter_by(email=email).first()
    if existing:
        return {"message": "User already exists"}, 409

    # 👇 IMPORTANT: role defaults to "user"
    user = User(
        email=email,
        password=generate_password_hash(password),
        role="user"
    )

    db.session.add(user)
    db.session.commit()

    return {"message": "Registration successful"}, 201


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    user = User.query.filter_by(email=email).first()

    if not user or not check_password_hash(user.password, password):
        return {"message": "Invalid credentials"}, 401

    access_token = create_access_token(
        identity={
            "id": user.id,
            "email": user.email,
            "role": user.role   # ✅ REQUIRED
        }
    )

    return {"access_token": access_token}, 200
