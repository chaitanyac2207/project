# coding=utf-8
import os
import requests
import random
from PIL import Image, ImageDraw

products = [
    # Electronics
    {"id": 1, "name": "MacBook Pro 16", "cat": "Electronics", "price": 2499.99, "desc": "The ultimate pro notebook with M2 Max chip, stunning Liquid Retina XDR display.", "uid": "1517336714731-489689fd1ca8"},
    {"id": 2, "name": "Sony WH-1000XM5", "cat": "Electronics", "price": 349.99, "desc": "Industry-leading noise cancellation, crystal clear hands-free calling.", "uid": "1618366712010-f4ae9c647dcb"},
    {"id": 3, "name": "Samsung Galaxy S24", "cat": "Electronics", "price": 1199.99, "desc": "Capture the night in low light, powerful processor, and S-Pen included.", "uid": "1610945265064-0e34e5519bbf"},
    {"id": 4, "name": "DJI Mini 3 Pro", "cat": "Electronics", "price": 759.00, "desc": "Lightweight, foldable drone with 4K HDR video, obstacle sensing.", "uid": "1579829366248-204fe8413f31"},
    
    # Home & Kitchen
    {"id": 5, "name": "Breville Espresso", "cat": "Home & Kitchen", "price": 699.95, "desc": "Create third-wave specialty coffee at home from bean to espresso.", "uid": "1556910103-1c02745a872e"},
    {"id": 6, "name": "Cast Iron Skillet", "cat": "Home & Kitchen", "price": 85.00, "desc": "Pre-seasoned cast iron skillet for searing, baking, broiling, and frying.", "uid": "1588160523841-3b7c3dcbdf36"},
    {"id": 7, "name": "Artisan Coffee Beans", "cat": "Home & Kitchen", "price": 24.50, "desc": "Freshly roasted single-origin Arabica beans with notes of dark chocolate.", "uid": "1559525839-b184a4d698c7"},
    {"id": 8, "name": "Ceramic Mug Set", "cat": "Home & Kitchen", "price": 35.00, "desc": "Set of 4 handcrafted ceramic mugs, microwave and dishwasher safe.", "uid": "1512152272829-40afc1380af1"},
    
    # Apparel
    {"id": 9, "name": "Nike Air Zoom", "cat": "Apparel", "price": 120.00, "desc": "Responsive cushioning and breathable mesh for maximum comfort.", "uid": "1542291026-7eec264c27ff"},
    {"id": 10, "name": "Classic Sneakers", "cat": "Apparel", "price": 85.00, "desc": "Timeless design with premium leather, perfect for everyday wear.", "uid": "1560769629-975ec94e6a86"},
    {"id": 11, "name": "Cotton T-Shirt", "cat": "Apparel", "price": 25.00, "desc": "100 percent organic cotton t-shirt. Soft, durable, and ethically sourced.", "uid": "1521572163474-6864f9cf17ab"},
    {"id": 12, "name": "Denim Jacket", "cat": "Apparel", "price": 89.99, "desc": "Vintage wash denim jacket with a relaxed fit. The perfect layer.", "uid": "1551028719-0c159a43acdc"},
    
    # Fitness
    {"id": 13, "name": "Dumbbell Set 50lbs", "cat": "Fitness", "price": 149.99, "desc": "Adjustable weight plates and heavy-duty handles for a home gym.", "uid": "1584916201218-f4242ceb4809"},
    {"id": 14, "name": "Premium Yoga Mat", "cat": "Fitness", "price": 45.00, "desc": "Non-slip texture, 6mm thickness for optimal joint support.", "uid": "1518611012118-696072aa579a"},
    {"id": 15, "name": "Iron Kettlebell", "cat": "Fitness", "price": 65.00, "desc": "Solid cast iron construction with a wide handle for swings.", "uid": "1571019614242-c5c5dee9f50b"},
    {"id": 16, "name": "Training Shoes", "cat": "Fitness", "price": 110.00, "desc": "Stable flat base and flexible toe box for weightlifting.", "uid": "1534438327276-14e5300c3a48"},
    
    # Gaming
    {"id": 17, "name": "PS5 Controller", "cat": "Gaming", "price": 69.99, "desc": "Haptic feedback and adaptive triggers bring gaming to life.", "uid": "1606813907291-d86efa9b94db"},
    {"id": 18, "name": "RGB Gaming PC", "cat": "Gaming", "price": 1599.00, "desc": "High-performance rig featuring RTX graphics and liquid cooling.", "uid": "1593640408182-31c70c8268f5"},
    {"id": 19, "name": "Pro Gamepad", "cat": "Gaming", "price": 55.00, "desc": "Ergonomic controller with customizable back paddles.", "uid": "1552820728-8b83bb6b773f"},
    {"id": 20, "name": "Nintendo Switch", "cat": "Gaming", "price": 299.99, "desc": "Play at home or on the go with this hybrid console.", "uid": "1542751371-adc38448a05e"},

    # Books
    {"id": 21, "name": "The Great Gatsby", "cat": "Books", "price": 15.99, "desc": "Classic novel by F. Scott Fitzgerald. A tale of the Jazz Age.", "uid": "1544947950-fa07a98d237f"},
    {"id": 22, "name": "Python Course", "cat": "Books", "price": 29.99, "desc": "A hands-on, project-based introduction to programming.", "uid": "1526379095098-d400fd0bf935"},
    {"id": 23, "name": "Design Patterns", "cat": "Books", "price": 45.00, "desc": "Elements of Reusable Object-Oriented Software. Essential.", "uid": "1589829085413-56de8ae18c73"},
    {"id": 24, "name": "Cookbook Basics", "cat": "Books", "price": 22.50, "desc": "Simple recipes and fundamental techniques for new chefs.", "uid": "1589998059171-988d887df646"},

    # Beauty
    {"id": 25, "name": "Face Serum", "cat": "Beauty", "price": 35.00, "desc": "Vitamin C and Hyaluronic Acid serum for glowing, youthful skin.", "uid": "1620916566398-39f1143ab7be"},
    {"id": 26, "name": "Matte Lipstick", "cat": "Beauty", "price": 18.00, "desc": "Long-lasting, smudge-proof matte lipstick in vibrant ruby red.", "uid": "1586495777744-4413f21062fa"},
    {"id": 27, "name": "Luxury Perfume", "cat": "Beauty", "price": 85.00, "desc": "Elegant fragrance with notes of vanilla, jasmine, and sandalwood.", "uid": "1594035987173-1fcd14fa1538"},
    {"id": 28, "name": "Body Scrub", "cat": "Beauty", "price": 24.99, "desc": "Exfoliating coffee and brown sugar body scrub for smooth skin.", "uid": "1608248593810-6d2d0c64ee33"},

    # Pet Supplies
    {"id": 29, "name": "Premium Dog Food", "cat": "Pet Supplies", "price": 45.00, "desc": "Grain-free dry dog food with real salmon and sweet potato.", "uid": "1583337130417-3346a1be7dee"},
    {"id": 30, "name": "Cat Scratch Post", "cat": "Pet Supplies", "price": 32.50, "desc": "Durable sisal rope scratching post with an interactive toy.", "uid": "1514888286974-6c03e2ca1dba"},
    {"id": 31, "name": "Orthopedic Pet Bed", "cat": "Pet Supplies", "price": 55.00, "desc": "Memory foam bed to relieve joint pain for older dogs and cats.", "uid": "1541781774459-bb2af2f05b55"},
    {"id": 32, "name": "Laser Pet Toy", "cat": "Pet Supplies", "price": 15.99, "desc": "Automatic rotating laser pointer toy to keep your pets entertained.", "uid": "1513360371669-4adf3dd7dff8"}
]

out_dir = "frontend/public/images"
os.makedirs(out_dir, exist_ok=True)
headers = {"User-Agent": "Mozilla/5.0"}

def create_fallback(p_id, name):
    img = Image.new('RGB', (800, 600), color = (73, 109, 137))
    d = ImageDraw.Draw(img)
    d.text((100,280), f"{name}\n(Img Unavailable)", fill=(255,255,255))
    img.save(f"{out_dir}/product_{p_id}.png")

seed_data = []

# Only download items 21-32 since 1-20 are already good (fallback or proper).
for p in products[20:]:
    url = f"https://images.unsplash.com/photo-{p['uid']}?q=80&w=800&auto=format&fit=crop"
    print(f"Downloading {p['name']}...")
    try:
        res = requests.get(url, headers=headers, timeout=10)
        path = f"{out_dir}/product_{p['id']}.png"
        if res.status_code == 200 and len(res.content) > 1000:
            with open(path, "wb") as f:
                f.write(res.content)
        else:
            create_fallback(p['id'], p['name'])
    except Exception as e:
        create_fallback(p['id'], p['name'])

for p in products:
    rating = round(random.uniform(3.3, 5.0), 1)
    seed_data.append(f"""        {{"name": "{p['name']}", "price": {p['price']}, "stock": {random.randint(10,100)}, "category": "{p['cat']}", "image_url": "/images/product_{p['id']}.png", "rating": {rating}, "description": "{p['desc']}"}}""")

seed_script = f"""from db import mongo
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
        {{"name": "Admin User", "email": "admin@gmail.com", "password_hash": admin_hash, "role": "admin", "created_at": datetime.datetime.now(datetime.UTC)}},
        {{"name": "John Doe", "email": "john@example.com", "password_hash": customer_hash, "role": "customer", "created_at": datetime.datetime.now(datetime.UTC)}}
    ])

    products = [
{",\n".join(seed_data)}
    ]
    db.products.insert_many(products)
    
    db.users.create_index("email", unique=True)
    db.orders.create_index("user_id")
    db.fraud_scores.create_index("order_id")
    print("Database seeded with robust 32 products!")

if __name__ == '__main__':
    with app.app_context():
        seed()
"""

with open("backend/seed.py", "w", encoding="utf-8") as f:
    f.write(seed_script)
    
print("Ready to run backend/seed.py")
