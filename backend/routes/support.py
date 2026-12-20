from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
import datetime
from bson import ObjectId
from db import mongo

support_bp = Blueprint('support', __name__)

@support_bp.route('', methods=['POST'], strict_slashes=False)
@jwt_required()
def create_ticket():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    subject = data.get('subject')
    message = data.get('message')
    
    ticket = {
        "user_id": user_id,
        "subject": subject,
        "status": "open",
        "messages": [
            {
                "sender": "user",
                "message": message,
                "timestamp": datetime.datetime.utcnow()
            }
        ],
        "created_at": datetime.datetime.utcnow(),
        "updated_at": datetime.datetime.utcnow()
    }
    
    ticket_id = mongo.db.support_tickets.insert_one(ticket).inserted_id
    ticket['_id'] = str(ticket_id)
    return jsonify(ticket), 201

@support_bp.route('', methods=['GET'], strict_slashes=False)
@jwt_required()
def get_tickets():
    user_id = get_jwt_identity()
    user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
    
    if user and user.get('role') == 'admin':
        # Admin sees all tickets
        tickets = list(mongo.db.support_tickets.find().sort("updated_at", -1))
        # Add user email to tickets for admin UI
        for t in tickets:
            t['_id'] = str(t['_id'])
            u = mongo.db.users.find_one({"_id": ObjectId(t['user_id'])})
            t['user_email'] = u['email'] if u else 'Unknown'
            t['user_name'] = u.get('name', 'Unknown') if u else 'Unknown'
    else:
        # Customer sees their tickets
        tickets = list(mongo.db.support_tickets.find({"user_id": user_id}).sort("updated_at", -1))
        for t in tickets:
            t['_id'] = str(t['_id'])
            
    return jsonify(tickets), 200

@support_bp.route('/<ticket_id>/reply', methods=['POST'])
@jwt_required()
def reply_ticket(ticket_id):
    user_id = get_jwt_identity()
    data = request.get_json()
    message = data.get('message')
    
    user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
    sender_type = "admin" if user and user.get('role') == 'admin' else "user"
    
    reply = {
        "sender": sender_type,
        "message": message,
        "timestamp": datetime.datetime.utcnow()
    }
    
    mongo.db.support_tickets.update_one(
        {"_id": ObjectId(ticket_id)},
        {
            "$push": {"messages": reply},
            "$set": {"updated_at": datetime.datetime.utcnow(), "status": "answered" if sender_type == "admin" else "open"}
        }
    )
    
    return jsonify({"msg": "Reply added"}), 200
