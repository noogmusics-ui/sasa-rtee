import { NextResponse } from "next/server";

const API_KEY = "AIzaSyDOT8LMDJxS7cXlkS70ERjJA7Ntj4qBu1A";

// --- HELPERS ---

// 1. Local Dictionary for instant fixes
const LOCAL_DICT: Record<string, string> = {
    "homem": "man",
    "homens": "men",
    "mulher": "woman",
    "mulheres": "women",
    "menino": "boy",
    "meninos": "boys",
    "menina": "girl",
    "meninas": "girls",
    "cachorro": "dog",
    "cão": "dog",
    "gato": "cat",
    "gatinho": "kitten",
    "casa": "house",
    "carro": "car",
    "bola": "ball",
    "pato": "duck",
    "leão": "lion"
};

async function translateWithMyMemory(text: string) {
    console.log("[Translation] Trying MyMemory API...");
    try {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=pt|en`;
        const response = await fetch(url);
        const json = await response.json();

        if (json.responseData && json.responseData.translatedText) {
            console.log(`[MyMemory Translation] '${text}' -> '${json.responseData.translatedText}'`);
            return json.responseData.translatedText;
        }
    } catch (e) {
        console.warn("MyMemory Translation failed:", e);
    }
    return null;
}

// Fallback Translation: Pollinations Text
async function translateWithPollinations(text: string) {
    const inst = `Translate to English: ${text}`;
    const url = `https://text.pollinations.ai/${encodeURIComponent(inst)}`;
    try {
        const res = await fetch(url);
        if (res.ok) return await res.text();
    } catch (e) { console.warn("Pollinations Text failed"); }
    return null;
}

async function translatePrompt(userPrompt: string) {
    // 1. Local Dict
    const lower = userPrompt.toLowerCase().trim();
    if (LOCAL_DICT[lower]) return LOCAL_DICT[lower];

    // 2. MyMemory
    const memory = await translateWithMyMemory(userPrompt);
    if (memory) return memory;

    // 3. Pollinations Text
    const poly = await translateWithPollinations(userPrompt);
    if (poly) return poly;

    return userPrompt; // Give up
}

async function generateWithPollinations(prompt: string) {
    console.log("[Fallback] Generating with Pollinations...", prompt);
    const fullPrompt = `${prompt}, children coloring book page, thick black outlines, white background, simple, cute line art, no shading, no color, disney style`;
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(fullPrompt)}?nologo=true&width=1024&height=1024&seed=${Math.floor(Math.random() * 1000)}`;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Pollinations Failed");
    const arrayBuffer = await res.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString('base64');
    return `data:image/jpeg;base64,${base64}`;
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { prompt } = body;

        // 1. TRANSLATION STEP
        const translatedPrompt = await translatePrompt(prompt);
        console.log(`[Backend] Final Prompt: ${translatedPrompt}`);

        // 2. GOOGLE GENERATION ATTEMPT
        const googlePrompt = `${translatedPrompt}, children coloring book page, black and white, simple lines, vector style, white background`;

        try {
            // Try Google first (Gemini 3 Pro)
            const MODEL = "gemini-3-pro-image-preview";
            const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;

            const payload = {
                contents: [{ parts: [{ text: googlePrompt }] }]
            };

            const response = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (response.status === 429 || response.status === 403 || !response.ok) {
                console.warn(`[Google API] Failed with ${response.status}. Switching to Fallback.`);
                throw new Error("Quota/Auth Error");
            }

            const data = await response.json();
            if (data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data) {
                const b64 = data.candidates[0].content.parts[0].inlineData.data;
                return NextResponse.json({ success: true, imageUrl: `data:image/jpeg;base64,${b64}` });
            }
        } catch (e) {
            console.warn("Google Generation Failed, using Fallback.");
        }

        // 3. FALLBACK GENERATION
        const fallbackImage = await generateWithPollinations(translatedPrompt);
        return NextResponse.json({ success: true, imageUrl: fallbackImage });

    } catch (e: any) {
        console.error("Critical Error in Route:", e);
        return NextResponse.json({ success: false, error: e.message || "Internal Server Error" }, { status: 500 });
    }
}
