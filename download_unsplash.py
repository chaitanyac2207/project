import requests

images = {
    1: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop", # Macbook
    2: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800&auto=format&fit=crop", # Headphones
    3: "https://images.unsplash.com/photo-1517256064527-09c73fc73e56?q=80&w=800&auto=format&fit=crop", # Espresso
    4: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop", # Nike Shoes
    5: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=800&auto=format&fit=crop", # Phone
    6: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=800&auto=format&fit=crop", # Chair
    7: "https://images.unsplash.com/photo-1579829366248-204fe8413f31?q=80&w=800&auto=format&fit=crop", # Drone
    8: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop", # Bag
    9: "https://images.unsplash.com/photo-1434493789847-2902a52dda8c?q=80&w=800&auto=format&fit=crop", # Watch
    10: "https://images.unsplash.com/photo-1585032767223-9528f8958e93?q=80&w=800&auto=format&fit=crop", # Skillet
    11: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=800&auto=format&fit=crop", # Mouse
    12: "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=800&auto=format&fit=crop", # Keyboard
    13: "https://images.unsplash.com/photo-1601121841355-6e945c7e0c8b?q=80&w=800&auto=format&fit=crop", # Yoga Mat
    14: "https://images.unsplash.com/photo-1567924675637-2eb1c3f5e135?q=80&w=800&auto=format&fit=crop", # Smart Thermostat
    15: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=800&auto=format&fit=crop" # Coffee Beans
}

headers = {"User-Agent": "Mozilla/5.0"}
for p_id, url in images.items():
    print(f"Downloading product {p_id}...")
    try:
        content = requests.get(url, headers=headers).content
        with open(f"frontend/public/images/product_{p_id}.png", "wb") as f:
            f.write(content)
        print(f"Saved product_{p_id}.png")
    except Exception as e:
        print(f"Failed {p_id}: {e}")
