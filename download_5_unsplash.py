import requests

images = {
    26: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=800&auto=format&fit=crop", # Apple Watch Smartwatch
    27: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=800&auto=format&fit=crop", # Dumbbells/Weights
    28: "https://images.unsplash.com/photo-1520256862855-398228c41684?q=80&w=800&auto=format&fit=crop", # Running Shoes Blue
    29: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=800&auto=format&fit=crop", # Earbuds
    30: "https://images.unsplash.com/photo-1572569531935-eb626f617066?q=80&w=800&auto=format&fit=crop"  # Shoes White
}

headers = {"User-Agent": "Mozilla/5.0"}
for p_id, url in images.items():
    print(f"Downloading product {p_id}...")
    try:
        content = requests.get(url, headers=headers).content
        with open(f"frontend/public/images/product_{p_id}.png", "wb") as f:
            f.write(content)
        print(f"Saved {p_id}")
    except:
        pass
