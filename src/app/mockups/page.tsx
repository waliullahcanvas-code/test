'use client';

import Link from 'next/link';
import { Sparkles, ArrowLeft, Download, Eye, Palette } from 'lucide-react';

const mockups = [
    {
        id: 1,
        name: 'Eid Bliss Mockup',
        image: '/mockup1.png',
        category: 'Eid',
        description: 'An elegant Eid card setting on a wooden table with jasmine.'
    },
    {
        id: 2,
        name: 'Birthday Garden Mockup',
        image: '/mockup2.png',
        category: 'Birthday',
        description: 'Vibrant birthday invitation mockup held in a garden setting.'
    }
];

export default function MockupsPage() {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Navbar */}
            <nav className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
                <div className="flex items-center gap-4">
                    <Link href="/" className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <ArrowLeft size={20} />
                    </Link>
                    <div className="flex items-center gap-2 font-bold text-xl text-emerald-600">
                        <Sparkles size={24} />
                        <span>Mockup Showcase</span>
                    </div>
                </div>
                <Link href="/editor" className="bg-emerald-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-emerald-700 transition-all shadow-md">
                    Start Designing
                </Link>
            </nav>

            <main className="max-w-7xl mx-auto px-6 py-12">
                <header className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Premium Card Mockups</h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Get inspired by our collection of professional card mockups.
                        See how your designs look in real-world environments.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {mockups.map((m) => (
                        <div key={m.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100">
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <img
                                    src={m.image}
                                    alt={m.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                    <button className="bg-white text-slate-900 p-3 rounded-full hover:scale-110 transition-transform">
                                        <Eye size={20} />
                                    </button>
                                    <button className="bg-emerald-500 text-white p-3 rounded-full hover:scale-110 transition-transform">
                                        <Palette size={20} />
                                    </button>
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                                        {m.category}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">{m.name}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    {m.description}
                                </p>
                            </div>
                        </div>
                    ))}

                    {/* Placeholder for more */}
                    <div className="bg-slate-100 rounded-2xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center p-8 text-center text-slate-400">
                        <Palette size={40} className="mb-4 opacity-20" />
                        <p className="font-medium">More mockups coming soon!</p>
                    </div>
                </div>
            </main>

            <footer className="bg-white border-t border-slate-200 py-12 text-center mt-20">
                <div className="flex items-center justify-center gap-2 font-bold text-lg text-slate-400 mb-4">
                    <Sparkles size={20} />
                    <span>CardMaker AI</span>
                </div>
                <p className="text-slate-400 text-sm">© {new Date().getFullYear()} CardMaker AI. Professional design made simple.</p>
            </footer>
        </div>
    );
}
