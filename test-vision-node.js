const fs = require('fs');
const https = require('https');

// API Key from colorlab.html
const API_KEY = "AIzaSyDOT8LMDJxS7cXlkS70ERjJA7Ntj4qBu1A";

// Path to the user's uploaded image (from metadata)
const IMG_PATH = "C:/Users/Home/.gemini/antigravity/brain/27fcc8cd-d014-44be-b31a-d2ca7c997db1/uploaded_image_1765435161555.png";

async function testVision() {
    console.log("--- Starting Vision Diagnostic Test ---");

    if (!fs.existsSync(IMG_PATH)) {
        console.error("Error: Image file not found at", IMG_PATH);
        return;
    }

    const imageBuffer = fs.readFileSync(IMG_PATH);
    const base64Image = imageBuffer.toString('base64');
    console.log(`Image loaded. Size: ${imageBuffer.length} bytes`);

    // Models to test
    const models = ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-1.5-pro-latest"];

    for (const model of models) {
        console.log(`\nTesting Model: ${model}...`);

        const payload = JSON.stringify({
            contents: [{
                parts: [
                    { text: "Describe this image." },
                    { inlineData: { mimeType: "image/png", data: base64Image } }
                ]
            }]
        });

        const options = {
            hostname: 'generativelanguage.googleapis.com',
            path: `/v1beta/models/${model}:generateContent?key=${API_KEY}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': payload.length
            }
        };

        await new Promise((resolve) => {
            const req = https.request(options, (res) => {
                let data = '';
                res.on('data', (chunk) => data += chunk);
                res.on('end', () => {
                    console.log(`Status Code: ${res.statusCode}`);
                    try {
                        const json = JSON.parse(data);
                        if (json.error) {
                            console.error("API Error:", JSON.stringify(json.error, null, 2));
                        } else if (json.candidates && json.candidates[0].content) {
                            console.log("SUCCESS! Description:", json.candidates[0].content.parts[0].text.substring(0, 100) + "...");
                        } else {
                            console.log("Unknown Response:", data.substring(0, 200));
                        }
                    } catch (e) {
                        console.error("Failed to parse response:", data);
                    }
                    resolve();
                });
            });

            req.on('error', (e) => {
                console.error("Request Error:", e);
                resolve();
            });

            req.write(payload);
            req.end();
        });
    }
}

testVision();
