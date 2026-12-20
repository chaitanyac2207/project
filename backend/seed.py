from db import mongo
from pymongo import MongoClient
import bcrypt
import datetime
from app import app

client = MongoClient('mongodb://localhost:27017/')
db = client['fraud_detection']

def seed():
    db.users.drop()
    db.products.drop()
    db.orders.drop()
    db.fraud_scores.drop()

    admin_hash = bcrypt.hashpw(b'admin123', bcrypt.gensalt())
    customer_hash = bcrypt.hashpw(b'customer123', bcrypt.gensalt())

    db.users.insert_many([
        {"name": "Admin User", "email": "admin@gmail.com", "password_hash": admin_hash, "role": "admin", "created_at": datetime.datetime.now(datetime.UTC)},
        {"name": "John Doe", "email": "john@example.com", "password_hash": customer_hash, "role": "customer", "created_at": datetime.datetime.now(datetime.UTC)}
    ])

    products = [
        {"name": "MacBook Pro 16", "price": 2499.99, "stock": 49, "category": "Electronics", "image_url": "/images/product_1.png", "rating": 3.6, "description": "The ultimate pro notebook with M2 Max chip, stunning Liquid Retina XDR display."},
        {"name": "Sony WH-1000XM5", "price": 349.99, "stock": 71, "category": "Electronics", "image_url": "/images/product_2.png", "rating": 4.3, "description": "Industry-leading noise cancellation, crystal clear hands-free calling."},
        {"name": "Samsung Galaxy S24", "price": 1199.99, "stock": 71, "category": "Electronics", "image_url": "/images/product_3.png", "rating": 3.7, "description": "Capture the night in low light, powerful processor, and S-Pen included."},
        {"name": "DJI Mini 3 Pro", "price": 759.0, "stock": 62, "category": "Electronics", "image_url": "/images/product_4.png", "rating": 4.7, "description": "Lightweight, foldable drone with 4K HDR video, obstacle sensing."},
        {"name": "Breville Espresso", "price": 699.95, "stock": 18, "category": "Home & Kitchen", "image_url": "/images/product_5.png", "rating": 3.4, "description": "Create third-wave specialty coffee at home from bean to espresso."},
        {"name": "Cast Iron Skillet", "price": 85.0, "stock": 48, "category": "Home & Kitchen", "image_url": "/images/product_6.png", "rating": 3.7, "description": "Pre-seasoned cast iron skillet for searing, baking, broiling, and frying."},
        {"name": "Artisan Coffee Beans", "price": 24.5, "stock": 45, "category": "Home & Kitchen", "image_url": "/images/product_7.png", "rating": 4.4, "description": "Freshly roasted single-origin Arabica beans with notes of dark chocolate."},
        {"name": "Ceramic Mug Set", "price": 35.0, "stock": 35, "category": "Home & Kitchen", "image_url": "/images/product_8.png", "rating": 3.5, "description": "Set of 4 handcrafted ceramic mugs, microwave and dishwasher safe."},
        {"name": "Nike Air Zoom", "price": 120.0, "stock": 76, "category": "Apparel", "image_url": "/images/product_9.png", "rating": 3.6, "description": "Responsive cushioning and breathable mesh for maximum comfort."},
        {"name": "Classic Sneakers", "price": 85.0, "stock": 76, "category": "Apparel", "image_url": "/images/product_10.png", "rating": 3.6, "description": "Timeless design with premium leather, perfect for everyday wear."},
        {"name": "Cotton T-Shirt", "price": 25.0, "stock": 26, "category": "Apparel", "image_url": "/images/product_11.png", "rating": 4.4, "description": "100 percent organic cotton t-shirt. Soft, durable, and ethically sourced."},
        {"name": "Denim Jacket", "price": 89.99, "stock": 37, "category": "Apparel", "image_url": "/images/product_12.png", "rating": 4.7, "description": "Vintage wash denim jacket with a relaxed fit. The perfect layer."},
        {"name": "Dumbbell Set 50lbs", "price": 149.99, "stock": 66, "category": "Fitness", "image_url": "/images/product_13.png", "rating": 4.7, "description": "Adjustable weight plates and heavy-duty handles for a home gym."},
        {"name": "Premium Yoga Mat", "price": 45.0, "stock": 64, "category": "Fitness", "image_url": "/images/product_14.png", "rating": 4.7, "description": "Non-slip texture, 6mm thickness for optimal joint support."},
        {"name": "Iron Kettlebell", "price": 65.0, "stock": 32, "category": "Fitness", "image_url": "/images/product_15.png", "rating": 3.4, "description": "Solid cast iron construction with a wide handle for swings."},
        {"name": "Training Shoes", "price": 110.0, "stock": 37, "category": "Fitness", "image_url": "/images/product_16.png", "rating": 4.7, "description": "Stable flat base and flexible toe box for weightlifting."},
        {"name": "PS5 Controller", "price": 69.99, "stock": 61, "category": "Gaming", "image_url": "/images/product_17.png", "rating": 4.6, "description": "Haptic feedback and adaptive triggers bring gaming to life."},
        {"name": "RGB Gaming PC", "price": 1599.0, "stock": 32, "category": "Gaming", "image_url": "/images/product_18.png", "rating": 4.4, "description": "High-performance rig featuring RTX graphics and liquid cooling."},
        {"name": "Pro Gamepad", "price": 55.0, "stock": 21, "category": "Gaming", "image_url": "/images/product_19.png", "rating": 4.5, "description": "Ergonomic controller with customizable back paddles."},
        {"name": "Nintendo Switch", "price": 299.99, "stock": 83, "category": "Gaming", "image_url": "/images/product_20.png", "rating": 4.3, "description": "Play at home or on the go with this hybrid console."},
        {"name": "The Great Gatsby", "price": 15.99, "stock": 74, "category": "Books", "image_url": "/images/product_21.png", "rating": 5.0, "description": "Classic novel by F. Scott Fitzgerald. A tale of the Jazz Age."},
        {"name": "Python Course", "price": 29.99, "stock": 62, "category": "Books", "image_url": "/images/product_22.png", "rating": 4.5, "description": "A hands-on, project-based introduction to programming."},
        {"name": "Design Patterns", "price": 45.0, "stock": 13, "category": "Books", "image_url": "/images/product_23.png", "rating": 3.9, "description": "Elements of Reusable Object-Oriented Software. Essential."},
        {"name": "Cookbook Basics", "price": 22.5, "stock": 68, "category": "Books", "image_url": "/images/product_24.png", "rating": 4.9, "description": "Simple recipes and fundamental techniques for new chefs."},
        {"name": "Face Serum", "price": 35.0, "stock": 98, "category": "Beauty", "image_url": "/images/product_25.png", "rating": 4.6, "description": "Vitamin C and Hyaluronic Acid serum for glowing, youthful skin."},
        {"name": "Matte Lipstick", "price": 18.0, "stock": 98, "category": "Beauty", "image_url": "/images/product_26.png", "rating": 4.8, "description": "Long-lasting, smudge-proof matte lipstick in vibrant ruby red."},
        {"name": "Luxury Perfume", "price": 85.0, "stock": 26, "category": "Beauty", "image_url": "/images/product_27.png", "rating": 3.8, "description": "Elegant fragrance with notes of vanilla, jasmine, and sandalwood."},
        {"name": "Body Scrub", "price": 24.99, "stock": 58, "category": "Beauty", "image_url": "/images/product_28.png", "rating": 3.6, "description": "Exfoliating coffee and brown sugar body scrub for smooth skin."},
        {"name": "Premium Dog Food", "price": 45.0, "stock": 22, "category": "Pet Supplies", "image_url": "/images/product_29.png", "rating": 3.6, "description": "Grain-free dry dog food with real salmon and sweet potato."},
        {"name": "Cat Scratch Post", "price": 32.5, "stock": 84, "category": "Pet Supplies", "image_url": "/images/product_30.png", "rating": 3.8, "description": "Durable sisal rope scratching post with an interactive toy."},
        {"name": "Orthopedic Pet Bed", "price": 55.0, "stock": 32, "category": "Pet Supplies", "image_url": "/images/product_31.png", "rating": 4.2, "description": "Memory foam bed to relieve joint pain for older dogs and cats."},
        {"name": "Laser Pet Toy", "price": 15.99, "stock": 44, "category": "Pet Supplies", "image_url": "/images/product_32.png", "rating": 3.8, "description": "Automatic rotating laser pointer toy to keep your pets entertained."}
    ]
    db.products.insert_many(products)
    
    db.users.create_index("email", unique=True)
    db.orders.create_index("user_id")
    db.fraud_scores.create_index("order_id")
    print("Database seeded with robust 32 products!")

if __name__ == '__main__':
    with app.app_context():
        seed()
