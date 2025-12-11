import Link from "next/link";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-crayon-blue mb-8 drop-shadow-md">
                Magic Coloring World 🎨
            </h1>
            <p className="text-xl md:text-2xl text-pencil-black mb-12 max-w-2xl">
                Create your own coloring pages with magic! Just tell us what you want to color.
            </p>

            <div className="flex flex-col sm:flex-row gap-8">
                <Link
                    href="/kids"
                    className="bg-crayon-red hover:bg-red-400 text-white text-3xl font-bold py-8 px-12 rounded-3xl shadow-xl transform transition hover:-translate-y-2 border-b-8 border-red-600"
                >
                    Let's Draw! 🖍️
                    <span className="block text-lg font-normal mt-2 opacity-90">(For Kids)</span>
                </Link>

                <Link
                    href="/parents"
                    className="bg-crayon-blue hover:bg-teal-400 text-white text-3xl font-bold py-8 px-12 rounded-3xl shadow-xl transform transition hover:-translate-y-2 border-b-8 border-teal-600"
                >
                    Parents Zone 🛡️
                    <span className="block text-lg font-normal mt-2 opacity-90">(Settings & Reports)</span>
                </Link>
            </div>
        </main>
    );
}
