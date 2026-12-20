from flask import Blueprint, jsonify
from bson import ObjectId
from db import mongo

products_bp = Blueprint('products', __name__)

@products_bp.route('', methods=['GET'], strict_slashes=False)
def get_products():
    products = list(mongo.db.products.find())
    return jsonify(products), 200

@products_bp.route('/<product_id>', methods=['GET'])
def get_product(product_id):
    product = mongo.db.products.find_one({"_id": ObjectId(product_id)})
    if not product:
        return jsonify({"msg": "Product not found"}), 404
    return jsonify(product), 200
