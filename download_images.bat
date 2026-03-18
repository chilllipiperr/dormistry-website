@echo off
if not exist assets mkdir assets

echo Downloading assets...

certutil -urlcache -split -f "https://image.pollinations.ai/prompt/minimalist%%20white%%20foldable%%20desk%%20lamp%%20studio%%20photography?width=400&height=400&nologo=true&seed=901" assets/p1.jpg
certutil -urlcache -split -f "https://image.pollinations.ai/prompt/aesthetic%%20matte%%20white%%20electric%%20kettle%%20studio?width=400&height=400&nologo=true&seed=902" assets/p2.jpg
certutil -urlcache -split -f "https://image.pollinations.ai/prompt/sage%%20green%%20portable%%20clip-on%%20fan%%20studio?width=400&height=400&nologo=true&seed=903" assets/p3.jpg
certutil -urlcache -split -f "https://image.pollinations.ai/prompt/round%%20warm%%20glowing%%20bedside%%20lamp%%20studio?width=400&height=400&nologo=true&seed=904" assets/p4.jpg
certutil -urlcache -split -f "https://image.pollinations.ai/prompt/white%%20power%%20strip%%20charging%%20dock%%20minimalist?width=400&height=400&nologo=true&seed=905" assets/p5.jpg
certutil -urlcache -split -f "https://image.pollinations.ai/prompt/beige%%20fabric%%20bluetooth%%20cube%%20speaker%%20studio?width=400&height=400&nologo=true&seed=906" assets/p6.jpg
certutil -urlcache -split -f "https://image.pollinations.ai/prompt/white%%20makeup%%20mirror%%20led%%20ring%%20studio?width=400&height=400&nologo=true&seed=907" assets/p7.jpg
certutil -urlcache -split -f "https://image.pollinations.ai/prompt/cozy%%20organized%%20dorm%%20desk%%20setup%%20macbook%%20lamp?width=800&height=500&nologo=true&seed=908" assets/hero.jpg

echo Downloads complete.
