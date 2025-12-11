import { KidButton } from "@/components/ui/KidButton";
import Link from "next/link";

const THEMES = [
    { id: "animals", name: "Animals 🦁", color: "bg-crayon-yellow" },
    { id: "vehicles", name: "Vehicles 🚗", color: "bg-crayon-red" },
    { id: "fantasy", name: "Fantasy 🏰", color: "bg-purple-300" },
    { id: "nature", name: "Nature 🌳", color: "bg-crayon-green" },
    { id: "numbers", name: "Numbers 123", color: "bg-orange-300" },
    { id: "letters", name: "Letters ABC", color: "bg-pink-300" },
];

export default function KidsDashboard() {
    return (
        <main className="min-h-screen p-8 bg-paper-white">
            <div className="max-w-6xl mx-auto">
                <header className="flex justify-between items-center mb-12">
                    <Link href="/">
                        <KidButton variant="secondary">🏠 Home</KidButton>
                    </Link>
                    <div className="text-3xl font-bold text-pencil-black">
                        Choose a Theme!
                    </div>
                    <div className="w-24" /> {/* Spacer */}
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {THEMES.map((theme) => (
                        <Link key={theme.id} href={`/kids/create?theme=${theme.id}`}>
                            <div
                                className={`${theme.color} aspect-square rounded-[3rem] p-8 flex flex-col items-center justify-center gap-4 shadow-xl transform transition-all hover:scale-105 hover:rotate-1 border-4 border-white cursor-pointer`}
                            >
                                <h2 className="text-4xl font-bold text-pencil-black text-center break-words w-full">
                                    {theme.name}
                                </h2>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}
