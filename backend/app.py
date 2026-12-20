from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from bson import ObjectId
import json
import datetime
from db import mongo

app = Flask(__name__)
CORS(app)

# Configuration
app.config['MONGO_URI'] = 'mongodb://localhost:27017/fraud_detection'
app.config['JWT_SECRET_KEY'] = 'super-secret-ecommerce-key-123'
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = datetime.timedelta(days=1)

mongo.init_app(app)
jwt = JWTManager(app)

from flask.json.provider import DefaultJSONProvider

class MongoJSONProvider(DefaultJSONProvider):
    def default(self, o):
        if isinstance(o, ObjectId):
            return str(o)
        if isinstance(o, datetime.datetime):
            return o.isoformat()
        return super().default(o)

app.json = MongoJSONProvider(app)

# Blueprint registration (will be created next)
from routes.auth import auth_bp
from routes.products import products_bp
from routes.orders import orders_bp
from routes.admin import admin_bp
from routes.support import support_bp

app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(products_bp, url_prefix='/api/products')
app.register_blueprint(orders_bp, url_prefix='/api/orders')
app.register_blueprint(admin_bp, url_prefix='/api/admin')
app.register_blueprint(support_bp, url_prefix='/api/support')

@app.route('/')
def index():
    return jsonify({"message": "Ecommerce Cyber Fraud Detection API is running!"})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
