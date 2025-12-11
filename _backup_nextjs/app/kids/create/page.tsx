"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { KidButton } from "@/components/ui/KidButton";
import Link from "next/link";
import { useSpeech } from "@/lib/use-speech";

function CreatePageContent() {
    const searchParams = useSearchParams();
    const theme = searchParams.get("theme") || "fun";

    const [prompt, setPrompt] = useState("");
    const [loading, setLoading] = useState(false);
    const [image, setImage] = useState<string | null>(null);

    const { speak } = useSpeech();

    const handleGenerate = async () => {
        if (!prompt) return;

        setLoading(true);
        speak("Making magic happen! Wait a second.");

        try {
            const res = await fetch("/api/generate", {
                method: "POST",
                body: JSON.stringify({ prompt, theme }),
            });
            const data = await res.json();
            if (data.success) {
                setImage(data.imageUrl);
                setTimeout(() => speak("Wow! Look what we made!"), 500);
            } else {
                throw new Error(data.error || "Failed to generate");
            }
        } catch (e: any) {
            console.error(e);
            alert(`Error: ${e.message || "The magic wand slipped. Try again!"}`);
        } finally {
            setLoading(false);
        }
    };

    const handlePrint = () => {
        speak("Let's print this picture!");
        window.print();
    };

    return (
        <div className="max-w-4xl mx-auto w-full">
            <header className="flex justify-between items-center mb-8">
                <Link href="/kids">
                    <KidButton variant="secondary">⬅️ Back</KidButton>
                </Link>
                <h1 className="text-3xl font-bold text-pencil-black capitalize text-center">
                    {theme} Drawing
                </h1>
                <div className="w-24" />
            </header>

            <div className="bg-white rounded-[3rem] p-8 shadow-xl border-4 border-dashed border-gray-300 min-h-[500px] flex flex-col items-center justify-center gap-8">
                {!image ? (
                    <div className="w-full max-w-lg flex flex-col gap-6 items-center">
                        <label
                            className="text-2xl font-bold text-pencil-black text-center cursor-pointer hover:text-crayon-blue transition-colors"
                            onClick={() => speak("What should we draw? Type it in the box below!")}
                        >
                            What should we draw? 🔊
                        </label>
                        <input
                            type="text"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="e.g. A flying cat"
                            className="w-full text-center text-3xl p-6 rounded-3xl border-4 border-crayon-blue focus:outline-none focus:ring-4 focus:ring-teal-200 placeholder:text-gray-300"
                        />
                        <KidButton
                            size="xl"
                            onClick={handleGenerate}
                            disabled={loading || !prompt}
                            className="w-full"
                        >
                            {loading ? "✨ Magic is happening... ✨" : "✨ Create Magic Picture! ✨"}
                        </KidButton>
                    </div>
                ) : (
                    <div className="flex flex-col items-center gap-6 w-full animate-in fade-in zoom-in duration-500">
                        <div className="relative w-full max-w-md aspect-square border-4 border-black bg-white shadow-inner">
                            {/* 
                  Using unoptimized image for external URL in this customized setup.
               */}
                            <img
                                src={image}
                                alt="Generated coloring page"
                                className="w-full h-full object-contain filter contrast-125 grayscale"
                            />
                        </div>

                        <div className="flex flex-wrap justify-center gap-4 no-print">
                            <KidButton
                                variant="success"
                                size="lg"
                                onClick={handlePrint}
                            >
                                Print 🖨️
                            </KidButton>
                            <KidButton
                                variant="primary"
                                size="lg"
                                onClick={() => {
                                    setImage(null);
                                    setPrompt("");
                                    speak("What shall we draw next?");
                                }}
                            >
                                Draw Another! 🎨
                            </KidButton>
                        </div>
                    </div>
                )}
            </div>

            {/* Audio Helper Global Button */}
            <div className="fixed bottom-8 right-8">
                <button
                    onClick={() => speak(image ? "Good job! Click print to save it." : "Type what you want to draw, then click the magic button!")}
                    className="bg-crayon-yellow hover:bg-yellow-300 text-black p-4 rounded-full shadow-lg border-4 border-orange-400 text-4xl transform hover:scale-110 transition-all z-50"
                    title="Speak help"
                >
                    🔊
                </button>
            </div>
        </div>
    );
}

export default function CreatePage() {
    return (
        <main className="min-h-screen p-4 sm:p-8 bg-paper-white flex flex-col items-center">
            <Suspense fallback={<div className="text-4xl text-crayon-blue font-bold">Loading...</div>}>
                <CreatePageContent />
            </Suspense>
        </main>
    );
}
