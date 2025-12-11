const https = require('https');

const API_KEY = "AIzaSyD2izA9K0VB-on-X3IeS2zMGaWrhA1hTyI";
const MODEL = "imagen-3.0-generate-001";

const prompt = "cute geometric cat";
const fullPrompt = `generate a clean, high-contrast black and white coloring page of ${prompt}.
Style requirements:
- Children's coloring book style, cute, Disney/Pixar aesthetic.
- THICK, BOLD black outlines only.
- PURE WHITE background (no gray backgrounds).
- NO shading, NO greyscale, NO filling, NO gradients.
- Simple, closed shapes suitable for young children to fill.
- Centered composition.
`;

const options = {
    hostname: 'generativelanguage.googleapis.com',
    path: `/v1beta/models?key=${API_KEY}`,
    method: 'GET',
    headers: {
        'Content-Type': 'application/json'
    }
};

console.log("Listing available models...");

const req = https.request(options, (res) => {
    let data = '';

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        console.log(`Status Code: ${res.statusCode}`);
        if (res.statusCode === 200) {
            try {
                const json = JSON.parse(data);
                if (json.models) {
                    console.log("AVAILABLE MODELS:");
                    json.models.forEach(m => {
                        console.log(`- ${m.name} [${m.supportedGenerationMethods.join(', ')}]`);
                    });
                } else {
                    console.log("No models found in list.");
                }
            } catch (e) {
                console.log("FAILURE: Could not parse JSON.");
            }
        } else {
            console.log("FAILURE: API returned error.");
            console.log(data);
        }
    });
});

req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
});

req.write(postData);
req.end();
