import os
from PIL import Image, ImageDraw, ImageFont
import random

# Create directory
out_dir = "frontend/public/images"
os.makedirs(out_dir, exist_ok=True)

products = [
    {"id": 1, "name": "MacBook Pro 16\"", "color1": "#1a1a2e", "color2": "#16213e", "cat": "Electronics"},
    {"id": 2, "name": "Sony WH-1000XM5", "color1": "#0f2027", "color2": "#203a43", "cat": "Electronics"},
    {"id": 3, "name": "Breville Espresso", "color1": "#3e1f47", "color2": "#31112c", "cat": "Home & Kitchen"},
    {"id": 4, "name": "Nike Air Zoom", "color1": "#cb2d3e", "color2": "#ef473a", "cat": "Apparel"},
    {"id": 5, "name": "Galaxy S24 Ultra", "color1": "#141e30", "color2": "#243b55", "cat": "Electronics"},
    {"id": 6, "name": "Herman Miller", "color1": "#2c3e50", "color2": "#3498db", "cat": "Furniture"},
    {"id": 7, "name": "DJI Mini 3 Pro", "color1": "#114357", "color2": "#f29492", "cat": "Electronics"},
    {"id": 8, "name": "Leather Bag", "color1": "#5c258d", "color2": "#4389a2", "cat": "Accessories"},
    {"id": 9, "name": "Apple Watch S9", "color1": "#4b6cb7", "color2": "#182848", "cat": "Electronics"},
    {"id": 10, "name": "Cast Iron Skillet", "color1": "#232526", "color2": "#414345", "cat": "Home & Kitchen"},
    {"id": 11, "name": "Gaming Mouse", "color1": "#0f0c29", "color2": "#302b63", "cat": "Electronics"},
    {"id": 12, "name": "Mech Keyboard", "color1": "#8e2de2", "color2": "#4a00e0", "cat": "Electronics"},
    {"id": 13, "name": "Yoga Mat", "color1": "#3a1c71", "color2": "#d76d77", "cat": "Fitness"},
    {"id": 14, "name": "Smart Thermostat", "color1": "#000428", "color2": "#004e92", "cat": "Smart Home"},
    {"id": 15, "name": "Coffee Beans", "color1": "#1e130c", "color2": "#9a8478", "cat": "Groceries"}
]

def hex_to_rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

for p in products:
    width, height = 800, 600
    image = Image.new('RGB', (width, height))
    draw = ImageDraw.Draw(image)
    
    c1 = hex_to_rgb(p["color1"])
    c2 = hex_to_rgb(p["color2"])
    
    # Draw gradient
    for y in range(height):
        r = int(c1[0] + (c2[0] - c1[0]) * y / height)
        g = int(c1[1] + (c2[1] - c1[1]) * y / height)
        b = int(c1[2] + (c2[2] - c1[2]) * y / height)
        draw.line([(0, y), (width, y)], fill=(r, g, b))
        
    # Draw simple text
    try:
        # try to use a default windows font if available
        font = ImageFont.truetype("arialbd.ttf", 60)
        sub_font = ImageFont.truetype("arial.ttf", 30)
    except:
        font = ImageFont.load_default()
        sub_font = ImageFont.load_default()

    name = p["name"]
    cat = p["cat"].upper()
    
    # Calculate bounding boxes
    bbox = draw.textbbox((0,0), name, font=font)
    name_w = bbox[2] - bbox[0]
    name_h = bbox[3] - bbox[1]
    
    bbox2 = draw.textbbox((0,0), cat, font=sub_font)
    cat_w = bbox2[2] - bbox2[0]
    
    draw.text(((width - name_w) / 2, height / 2 - name_h), name, fill="white", font=font)
    draw.text(((width - cat_w) / 2, height / 2 + 20), cat, fill=(200, 200, 200), font=sub_font)
    
    image.save(f"{out_dir}/product_{p['id']}.png")
    print(f"Generated product_{p['id']}.png")
