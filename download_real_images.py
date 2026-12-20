import os
import requests
from duckduckgo_search import DDGS

out_dir = "frontend/public/images"
os.makedirs(out_dir, exist_ok=True)

products = [
    {"id": 1, "name": "MacBook Pro 16 laptop"},
    {"id": 2, "name": "Sony WH-1000XM5 headphones"},
    {"id": 3, "name": "Breville Espresso machine"},
    {"id": 4, "name": "Nike Air Zoom running shoes"},
    {"id": 5, "name": "Galaxy S24 Ultra phone"},
    {"id": 6, "name": "Herman Miller Aeron chair"},
    {"id": 7, "name": "DJI Mini 3 Pro drone"},
    {"id": 8, "name": "Leather Messenger Bag"},
    {"id": 9, "name": "Apple Watch Series 9"},
    {"id": 10, "name": "Cast Iron Skillet"},
    {"id": 11, "name": "Razer Gaming Mouse"},
    {"id": 12, "name": "Mechanical Keyboard custom"},
    {"id": 13, "name": "Yoga Mat rolled"},
    {"id": 14, "name": "Nest Smart Thermostat"},
    {"id": 15, "name": "Roasted Coffee Beans macro"}
]

with DDGS() as ddgs:
    for p in products:
        print(f"Searching for {p['name']}...")
        results = ddgs.images(
            p["name"],
            region="wt-wt",
            safesearch="moderate",
            size="Medium",
            max_results=3,
        )
        
        success = False
        for res in results:
            url = res['image']
            try:
                print(f"Downloading {url}")
                img_data = requests.get(url, timeout=5).content
                with open(f"{out_dir}/product_{p['id']}.png", 'wb') as handler:
                    handler.write(img_data)
                success = True
                print(f"Success for product {p['id']}!")
                break
            except Exception as e:
                print(f"Failed to download: {e}")
                
        if not success:
            print(f"COULD NOT DOWNLOAD IMAGE FOR {p['name']}")
