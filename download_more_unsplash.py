import requests
import time

images = {
    16: "https://images.unsplash.com/photo-1507764923504-cd90bf7da772?q=80&w=800&auto=format&fit=crop", # iPad / Tablet
    17: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=800&auto=format&fit=crop", # Polaroid Camera
    18: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=800&auto=format&fit=crop", # Wireless Earbuds
    19: "https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=800&auto=format&fit=crop", # Studio Headphones
    20: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=800&auto=format&fit=crop", # Casual Sneakers
    21: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?q=80&w=800&auto=format&fit=crop", # PS5 Controller
    22: "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?q=80&w=800&auto=format&fit=crop", # Remote Control Toy / Drone
    23: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop", # Minimalist Watch
    24: "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?q=80&w=800&auto=format&fit=crop", # Backpack
    25: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=800&auto=format&fit=crop"  # Hydro Flask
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
    time.sleep(1)
