import os
import requests
import json

out_dir = "frontend/public/images"
headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}

queries = [
    (7, "Quadcopter"),
    (8, "Messenger bag"),
    (9, "Apple Watch"),
    (10, "Frying pan"),
    (11, "Computer mouse"),
    (12, "Computer keyboard"),
    (13, "Yoga mat"),
    (14, "Thermostat"),
    (15, "Coffee bean")
]

for p_id, query in queries:
    try:
        search_url = f"https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch={query}&utf8=&format=json"
        res = requests.get(search_url, headers=headers).json()
        
        if not res.get("query", {}).get("search"): continue
            
        title = res["query"]["search"][0]["title"]
        img_url = f"https://en.wikipedia.org/w/api.php?action=query&titles={title}&prop=images&format=json"
        res = requests.get(img_url, headers=headers).json()
        pages = res["query"]["pages"]
        page_id = list(pages.keys())[0]
        
        if "images" not in pages[page_id]: continue
            
        images = pages[page_id]["images"]
        chosen_file = None
        for img in images:
            name = img["title"]
            if not name.lower().endswith(".svg") and not name.lower().endswith(".webm") and not "icon" in name.lower() and not "logo" in name.lower():
                chosen_file = name
                break
                
        if not chosen_file: chosen_file = images[0]["title"]
            
        file_info_url = f"https://en.wikipedia.org/w/api.php?action=query&titles={chosen_file}&prop=imageinfo&iiprop=url&format=json"
        res = requests.get(file_info_url, headers=headers).json()
        
        pages = res["query"]["pages"]
        file_id = list(pages.keys())[0]
        
        if "imageinfo" not in pages[file_id]: continue
            
        final_url = pages[file_id]["imageinfo"][0]["url"]
        
        print(f"Downloading {final_url} for {query}")
        img_data = requests.get(final_url, headers=headers, timeout=10).content
        with open(f"{out_dir}/product_{p_id}.png", 'wb') as handler:
            handler.write(img_data)
        print(f"Saved product_{p_id}.png")
    except Exception as e:
        print(f"Failed {query}: {e}")
