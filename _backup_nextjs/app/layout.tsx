import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Kid's Coloring AI - Fun Art for Everyone!",
    description: "Generate magical coloring pages with AI",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="bg-paper-white min-h-screen">
                {children}
            </body>
        </html>
    );
}
