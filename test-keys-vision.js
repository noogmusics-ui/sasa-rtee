const https = require('https');

const KEYS = [
    { name: "Key_from_PhotoColor", value: "AIzaSyDOT8LMDJxS7cXlkS70ERjJA7Ntj4qBu1A" },
    { name: "Key_from_Debug", value: "AIzaSyD2izA9K0VB-on-X3IeS2zMGaWrhA1hTyI" }
];

// A small 1x1 red dot png in base64
const BASE64_IMG = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";

async function testKey(keyItem) {
    console.log(`\nTesting ${keyItem.name} (${keyItem.value.substring(0, 10)}...)...`);

    // Test with Gemini 1.5 Flash (Fast and supports vision)
    const model = "gemini-1.5-flash";

    const payload = JSON.stringify({
        contents: [{
            parts: [
                { text: "What is this? Answer in 1 word." },
                { inlineData: { mimeType: "image/png", data: BASE64_IMG } }
            ]
        }]
    });

    const options = {
        hostname: 'generativelanguage.googleapis.com',
        path: `/v1beta/models/${model}:generateContent?key=${keyItem.value}`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': payload.length
        }
    };

    return new Promise((resolve) => {
        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    if (json.error) {
                        console.error(`❌ FAILED: ${json.error.message}`);
                        resolve(false);
                    } else if (json.candidates && json.candidates[0].content) {
                        const answer = json.candidates[0].content.parts[0].text.trim(); // Should be "Red" or "Image"
                        console.log(`✅ SUCCESS! AI saw: "${answer}"`);
                        resolve(true);
                    } else {
                        console.log("⚠️ Unknown response", json);
                        resolve(false);
                    }
                } catch (e) {
                    console.error("Parse error", e);
                    resolve(false);
                }
            });
        });

        req.on('error', (e) => {
            console.error("Network error", e);
            resolve(false);
        });

        req.write(payload);
        req.end();
    });
}

async function run() {
    console.log("--- STARTING KILLER DIAGNOSTIC ---");
    let workings = 0;
    for (const k of KEYS) {
        const success = await testKey(k);
        if (success) workings++;
    }
    console.log("--- DONE ---");
}

run();
