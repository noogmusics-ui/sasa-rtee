
// gemini-tests.js
// Módulo de testes automáticos para diagnóstico de erros na API Gemini

export async function rodarTestesGeminiInternos() {
    console.log("%c[Teste Gemini] Iniciando testes automáticos...", "color: orange; font-weight: bold;");
    const API_KEY = "AIzaSyD2izA9K0VB-on-X3IeS2zMGaWrhA1hTyI"; // Hardcoded conforme index.html

    const testPrompt = "gato fofo sentado, corpo inteiro";

    // TESTE 1: TENTATIVA DE GERAÇÃO SIMPLES
    try {
        console.log(`[Teste Gemini] Tentando gerar imagem de teste: "${testPrompt}"...`);

        const body = {
            contents: [{ parts: [{ text: testPrompt }] }],
            generationConfig: {
                responseMimeType: "image/png",
                temperature: 0.45
            }
        };

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            }
        );

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Status ${response.status}: ${errorText}`);
        }

        const json = await response.json();

        if (json.candidates && json.candidates[0].content && json.candidates[0].content.parts[0].inlineData) {
            const base64 = json.candidates[0].content.parts[0].inlineData.data;
            console.log("%c[Teste Gemini] SUCESSO! Imagem gerada.", "color: green; font-weight: bold;");
            console.log("[Teste Gemini] Preview Base64:", base64.substring(0, 50) + "...");
            return true;
        } else {
            console.warn("[Teste Gemini] A resposta veio, mas sem inlineData (provavelmente veio texto).", json);
            return false;
        }

    } catch (erro) {
        console.error("%c[Teste Gemini] FALHA NO TESTE AUTOMÁTICO:", "color: red; font-weight: bold;", erro);
        return false;
    } finally {
        console.log("[Teste Gemini] Testes finalizados.");
    }
}
