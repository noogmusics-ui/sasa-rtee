import { useCallback, useEffect, useRef, useState } from "react";

export function useSpeech() {
    const [isSupported, setIsSupported] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const synth = useRef<SpeechSynthesis | null>(null);

    useEffect(() => {
        if (typeof window !== "undefined" && window.speechSynthesis) {
            synth.current = window.speechSynthesis;
            setIsSupported(true);
        }
    }, []);

    const speak = useCallback((text: string) => {
        if (!synth.current) return;

        // Cancel current speech
        synth.current.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        // Try to select a friendly voice if possible (browser dependent)
        const voices = synth.current.getVoices();
        // Prefer a female voice or Google US English as they often sound friendlier
        const friendlyVoice = voices.find(v => v.name.includes("Female") || v.name.includes("Google US English"));
        if (friendlyVoice) utterance.voice = friendlyVoice;

        utterance.rate = 0.9; // Slightly slower for kids
        utterance.pitch = 1.1; // Slightly higher pitch

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        synth.current.speak(utterance);
    }, []);

    const cancel = useCallback(() => {
        if (synth.current) {
            synth.current.cancel();
            setIsSpeaking(false);
        }
    }, []);

    return { speak, cancel, isSpeaking, isSupported };
}
