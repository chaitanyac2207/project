import requests

images = {
    7: "https://upload.wikimedia.org/wikipedia/commons/4/4b/DJI_Phantom_3_Advanced.jpg",
    8: "https://upload.wikimedia.org/wikipedia/commons/e/ea/Leather_messenger_bag.jpg",
    9: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Apple_Watch_Series_4.jpg",
    10: "https://upload.wikimedia.org/wikipedia/commons/d/da/Cast-iron_skillet.jpg",
    11: "https://upload.wikimedia.org/wikipedia/commons/2/22/Computer_mouse.jpg",
    12: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Mechanical_Keyboard.jpg",
    13: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Yoga_mat.jpg",
    14: "https://upload.wikimedia.org/wikipedia/commons/3/36/Nest_Learning_Thermostat_3rd_Generation.jpg",
    15: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Roasted_coffee_beans.jpg"
}

headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}

for p_id, url in images.items():
    try:
        print(f"Downloading {p_id}")
        img = requests.get(url, headers=headers).content
        with open(f"frontend/public/images/product_{p_id}.png", "wb") as f:
            f.write(img)
    except:
        pass
