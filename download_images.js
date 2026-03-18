const https = require('https');
const fs = require('fs');
const path = require('path');

const assetsDir = path.join(__dirname, 'assets');
if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir);
}

const products = [
    { filename: "p1.jpg", url: "https://image.pollinations.ai/prompt/minimalist%20white%20foldable%20desk%20lamp%20studio%20photography%20beige%20background?width=400&height=400&nologo=true&seed=1001" },
    { filename: "p2.jpg", url: "https://image.pollinations.ai/prompt/aesthetic%20matte%20white%20electric%20kettle%20studio%20photography%20beige%20background?width=400&height=400&nologo=true&seed=1002" },
    { filename: "p3.jpg", url: "https://image.pollinations.ai/prompt/sage%20green%20portable%20clip-on%20fan%20studio%20photography%20beige%20background?width=400&height=400&nologo=true&seed=1003" },
    { filename: "p4.jpg", url: "https://image.pollinations.ai/prompt/round%20warm%20glowing%20bedside%20lamp%20studio%20photography%20beige%20background?width=400&height=400&nologo=true&seed=1004" },
    { filename: "p5.jpg", url: "https://image.pollinations.ai/prompt/white%20power%20strip%20charging%20dock%20minimalist%20studio%20photography%20beige%20background?width=400&height=400&nologo=true&seed=1005" },
    { filename: "p6.jpg", url: "https://image.pollinations.ai/prompt/beige%20fabric%20bluetooth%20cube%20speaker%20studio%20photography%20white%20background?width=400&height=400&nologo=true&seed=1006" },
    { filename: "p7.jpg", url: "https://image.pollinations.ai/prompt/white%20makeup%20mirror%20led%20ring%20studio%20photography%20front%20view?width=400&height=400&nologo=true&seed=1007" },
    { filename: "hero.jpg", url: "https://image.pollinations.ai/prompt/cozy%20organized%20dorm%20desk%20setup%20macbook%20lamp%20plant%20minimalist%20beige%20aesthetic%20studio?width=800&height=500&nologo=true&seed=1008" }
];

products.forEach(p => {
    const file = fs.createWriteStream(path.join(assetsDir, p.filename));
    console.log(`Downloading ${p.filename}...`);
    https.get(p.url, response => {
        response.pipe(file);
        file.on('finish', () => {
            file.close();
            console.log(`Saved ${p.filename}`);
        });
    }).on('error', err => {
        fs.unlink(path.join(assetsDir, p.filename), () => { }); // Delete partial file
        console.error(`Error downloading ${p.filename}: ${err.message}`);
    });
});
