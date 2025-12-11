const https = require('https');

const API_KEY = "AIzaSyDOT8LMDJxS7cXlkS70ERjJA7Ntj4qBu1A";

async function testModel(model) {
    console.log(`\n--- Testing Model: ${model} ---`);
    const prompt = "a circle";

    const payload = {
        contents: [{ parts: [{ text: prompt }] }]
    };

    const options = {
        hostname: 'generativelanguage.googleapis.com',
        path: `/v1beta/models/${model}:generateContent?key=${API_KEY}`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        }
    };

    return new Promise((resolve) => {
        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                console.log(`Status Code: ${res.statusCode}`);
                if (res.statusCode !== 200) {
                    try {
                        const json = JSON.parse(data);
                        console.log("Error Details:", JSON.stringify(json, null, 2));
                    } catch (e) {
                        console.log("Error Body:", data);
                    }
                } else {
                    console.log("Success! (Image data received)");
                }
                resolve();
            });
        });

        req.on('error', (e) => {
            console.error(`Problem with request: ${e.message}`);
            resolve();
        });

        req.write(JSON.stringify(payload));
        req.end();
    });
}

async function run() {
    await testModel("gemini-3-pro-image-preview");
    await testModel("gemini-2.5-flash-image");
}

run();
