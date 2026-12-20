from flask import Blueprint, request, jsonify
import bcrypt
from flask_jwt_extended import create_access_token
import datetime
import datetime

# We need mongo from app, but since blueprint is imported in app, 
# we can use current_app to access mongo.
from flask import current_app
from db import mongo

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/signup', methods=['POST'])
def signup():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    name = data.get('name')
    role = data.get('role', 'customer') # default role
    
    if not email or not password:
        return jsonify({"msg": "Missing email or password"}), 400
    if mongo.db.users.find_one({"email": email}):
        return jsonify({"msg": "User already exists"}), 400
        
    hashed = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
    
    user = {
        "email": email,
        "password_hash": hashed,
        "name": name,
        "role": role,
        "created_at": datetime.datetime.utcnow()
    }
    
    mongo.db.users.insert_one(user)
    return jsonify({"msg": "User created successfully"}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    user = mongo.db.users.find_one({"email": email})
    
    if not user or not bcrypt.checkpw(password.encode('utf-8'), user['password_hash']):
        return jsonify({"msg": "Bad email or password"}), 401
        
    access_token = create_access_token(
        identity=str(user['_id']), 
        additional_claims={"role": user['role'], "name": user['name']}
    )
    return jsonify(access_token=access_token, user={"id": str(user['_id']), "name": user['name'], "role": user['role']}), 200
