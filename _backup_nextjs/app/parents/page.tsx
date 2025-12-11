import { KidButton } from "@/components/ui/KidButton";
import Link from "next/link";

export default function ParentsDashboard() {
    return (
        <main className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-5xl mx-auto">
                <header className="flex justify-between items-center mb-12">
                    <Link href="/">
                        <button className="text-gray-600 hover:text-black font-semibold flex items-center gap-2">
                            ⬅ Back to Home
                        </button>
                    </Link>
                    <h1 className="text-3xl font-bold text-gray-800">Parents Dashboard 🛡️</h1>
                    <div className="w-24" />
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Activity Report Card */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
                        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                            📊 Activity Report
                        </h2>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center p-4 bg-blue-50 rounded-xl">
                                <div>
                                    <p className="text-sm text-gray-500">Total Drawings</p>
                                    <p className="text-2xl font-bold text-blue-600">12</p>
                                </div>
                                <div className="text-3xl">🎨</div>
                            </div>

                            <div className="space-y-2">
                                <p className="text-sm font-semibold text-gray-600">Favorite Themes</p>
                                <div className="flex gap-2">
                                    <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">Animals 🦁</span>
                                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">Vehicles 🚗</span>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-100">
                                <p className="text-sm text-gray-500 mb-2">Recent Activity</p>
                                <ul className="text-sm space-y-2">
                                    <li className="flex justify-between text-gray-600">
                                        <span>Generated "Flying Cat"</span>
                                        <span className="text-gray-400">2h ago</span>
                                    </li>
                                    <li className="flex justify-between text-gray-600">
                                        <span>Printed "Red Firetext"</span>
                                        <span className="text-gray-400">1d ago</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Settings Card */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
                        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                            ⚙️ Settings
                        </h2>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Age Group</label>
                                <select className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
                                    <option>Toddler (2-3 years)</option>
                                    <option>Preschool (4-5 years)</option>
                                </select>
                                <p className="text-xs text-gray-500 mt-1">Adjusts complexity of generated images.</p>
                            </div>

                            <div className="flex items-center justify-between">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Audio Instructions</label>
                                    <p className="text-xs text-gray-500">Read out prompts and buttons</p>
                                </div>
                                <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
                            </div>

                            <div className="flex items-center justify-between">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Strict Safe Search</label>
                                    <p className="text-xs text-gray-500">Filter all prompts via API</p>
                                </div>
                                <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
                            </div>

                            <div className="pt-4">
                                <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">Save Changes</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
