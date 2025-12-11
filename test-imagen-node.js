
const https = require('https');

const API_KEY = "AIzaSyD2izA9K0VB-on-X3IeS2zMGaWrhA1hTyI";

async function testModel(modelName) {
    return new Promise((resolve) => {
        const postData = JSON.stringify({
            instances: [{ prompt: "A coloring page of a cute cat" }],
            parameters: { sampleCount: 1 }
        });

        const options = {
            hostname: 'generativelanguage.googleapis.com',
            path: `/v1beta/models/${modelName}:predict?key=${API_KEY}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            }
        };

        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => { data += chunk; });
            res.on('end', () => {
                console.log(`\n--- RESULT FOR ${modelName} ---`);
                console.log(`STATUS: ${res.statusCode}`);
                // Safely print preview
                if (data.length > 200) console.log(data.substring(0, 200) + "...");
                else console.log(data);
                resolve();
            });
        });

        req.on('error', (e) => {
            console.error(`ERROR ${modelName}: ${e.message}`);
            resolve();
        });

        req.write(postData);
        req.end();
    });
}

(async () => {
    console.log("Testing models...");
    await testModel("imagen-3.0-generate-001");
    await testModel("image-generation-001"); // Imagen 2 legacy
})();
