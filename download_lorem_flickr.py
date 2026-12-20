import os
import requests

out_dir = "frontend/public/images"
os.makedirs(out_dir, exist_ok=True)

keywords = {
    1: "macbook",
    2: "headphones",
    3: "espresso",
    4: "sneakers",
    5: "smartphone",
    6: "officechair",
    7: "drone",
    8: "leatherbag",
    9: "smartwatch",
    10: "skillet",
    11: "gamingmouse",
    12: "mechanicalkeyboard",
    13: "yogamat",
    14: "thermostat",
    15: "coffeebeans"
}

for p_id, kw in keywords.items():
    print(f"Downloading {kw}...")
    url = f"https://loremflickr.com/800/600/{kw}?lock=1" # use lock=1 to get a consistent image
    try:
        # allow_redirects=True is default in requests.get
        response = requests.get(url, timeout=15)
        if response.status_code == 200:
            with open(f"{out_dir}/product_{p_id}.png", "wb") as f:
                f.write(response.content)
            print(f"Saved product_{p_id}.png")
        else:
            print(f"Failed {kw}: {response.status_code}")
    except Exception as e:
        print(f"Error {kw}: {e}")
