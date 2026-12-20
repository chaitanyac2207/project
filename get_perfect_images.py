import requests

images = {
    1: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/2019_16-inch_MacBook_Pro_%2849183242933%29.jpg/800px-2019_16-inch_MacBook_Pro_%2849183242933%29.jpg",
    2: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Sony_WH-1000XM3_Black.jpg/800px-Sony_WH-1000XM3_Black.jpg",
    3: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Breville_860_1_2017-09-24.jpg/800px-Breville_860_1_2017-09-24.jpg",
    4: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Nike_Air_Zoom_Pegasus_36.jpg/800px-Nike_Air_Zoom_Pegasus_36.jpg",
    5: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Samsung_Galaxy_S24_Ultra%2C_Titanium_Violet.jpg/800px-Samsung_Galaxy_S24_Ultra%2C_Titanium_Violet.jpg",
    6: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Aeron_chair_Brooklyn_Museum.jpg/800px-Aeron_chair_Brooklyn_Museum.jpg",
    7: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/DJI_Mini_3_Pro_%2852204558509%29.jpg/800px-DJI_Mini_3_Pro_%2852204558509%29.jpg",
    8: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Apple_Watch_Series_4.jpg/800px-Apple_Watch_Series_4.jpg",
    9: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Cast-iron_skillet.jpg/800px-Cast-iron_skillet.jpg",
    10: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Mechanical_Keyboard.jpg/800px-Mechanical_Keyboard.jpg",
    11: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Computer_mouse.jpg/800px-Computer_mouse.jpg",
    12: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Yoga_mat.jpg/800px-Yoga_mat.jpg"
}

headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}

for p_id, url in images.items():
    try:
        print(f"Downloading {p_id}")
        img = requests.get(url, headers=headers).content
        with open(f"frontend/public/images/product_{p_id}.png", "wb") as f:
            f.write(img)
    except Exception as e:
        print(f"Failed {p_id}: {e}")
