const API_KEY = "AIzaSyD2izA9K0VB-on-X3IeS2zMGaWrhA1hTyI";
const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;

async function listModels() {
    try {
        const response = await fetch(url);
        const data = await response.json();
        if (data.models) {
            console.log("Available Models:");
            data.models.forEach(m => {
                if (m.name.includes("imagen") || m.supportedGenerationMethods.includes("predict")) {
                    console.log(`- ${m.name} (${m.supportedGenerationMethods.join(", ")})`);
                }
            });
            // Also log everything just in case
            // console.log(JSON.stringify(data, null, 2)); 
        } else {
            console.log("No models found or error:", data);
        }
    } catch (error) {
        console.error("Fetch error:", error);
    }
}

listModels();
