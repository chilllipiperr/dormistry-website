import urllib.request
import os

# Ensure assets directory exists
if not os.path.exists('assets'):
    os.makedirs('assets')

# Define products and their prompts
products = [
    {
        "filename": "assets/p1.jpg",
        "url": "https://image.pollinations.ai/prompt/minimalist%20white%20foldable%20desk%20lamp%20studio%20photography%20beige%20background?width=400&height=400&nologo=true&seed=601"
    },
    {
        "filename": "assets/p2.jpg",
        "url": "https://image.pollinations.ai/prompt/aesthetic%20matte%20white%20electric%20kettle%20studio%20photography%20beige%20background?width=400&height=400&nologo=true&seed=602"
    },
    {
        "filename": "assets/p3.jpg",
        "url": "https://image.pollinations.ai/prompt/sage%20green%20portable%20clip-on%20fan%20studio%20photography%20beige%20background?width=400&height=400&nologo=true&seed=603"
    },
    {
        "filename": "assets/p4.jpg",
        "url": "https://image.pollinations.ai/prompt/round%20warm%20glowing%20bedside%20lamp%20studio%20photography%20beige%20background?width=400&height=400&nologo=true&seed=604"
    },
    {
        "filename": "assets/p5.jpg",
        "url": "https://image.pollinations.ai/prompt/white%20power%20strip%20charging%20dock%20minimalist%20studio%20photography%20beige%20background?width=400&height=400&nologo=true&seed=605"
    },
    {
        "filename": "assets/p6.jpg",
        "url": "https://image.pollinations.ai/prompt/beige%20fabric%20bluetooth%20cube%20speaker%20studio%20photography%20white%20background?width=400&height=400&nologo=true&seed=606"
    },
    {
        "filename": "assets/p7.jpg",
        "url": "https://image.pollinations.ai/prompt/white%20makeup%20mirror%20led%20ring%20studio%20photography%20front%20view?width=400&height=400&nologo=true&seed=607"
    },
    {
        "filename": "assets/hero.jpg",
        "url": "https://image.pollinations.ai/prompt/cozy%20organized%20dorm%20desk%20setup%20macbook%20lamp%20plant%20minimalist%20beige%20aesthetic%20studio?width=800&height=500&nologo=true&seed=608"
    }
]

print("Starting image downloads with urllib...")

for p in products:
    try:
        print(f"Downloading {p['filename']}...")
        # Add headers to mimic a browser, sometimes helps, though usually not needed for pollinations
        req = urllib.request.Request(p['url'], headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=30) as response, open(p['filename'], 'wb') as out_file:
            data = response.read()
            out_file.write(data)
            print(f"Successfully saved {p['filename']} ({len(data)} bytes)")
    except Exception as e:
        print(f"Error downloading {p['filename']}: {e}")

print("Download process completed.")
