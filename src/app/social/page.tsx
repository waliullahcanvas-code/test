'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import { toPng } from 'html-to-image';
import download from 'downloadjs';
import {
    Download, ArrowLeft, Quote, Sparkles,
    Type, User, Layout, Share2, Camera,
    Heart, MessageCircle, Send, Bookmark, MoreHorizontal
} from 'lucide-react';
import Link from 'next/link';

export default function SocialQuotePage() {
    const cardRef = useRef<HTMLDivElement>(null);
    const [quote, setQuote] = useState("Life is a journey of continuous growth. Every challenge teaches us something new, and every setback invites us to rise again stronger. Embrace each moment, for it shapes the person you are becoming.");
    const [author, setAuthor] = useState("reallygreatsite");
    const [activeTemplate, setActiveTemplate] = useState(1);
    const [downloading, setDownloading] = useState(false);
    const [userImage, setUserImage] = useState<string | null>(null);
    const [profileImage, setProfileImage] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const profileInputRef = useRef<HTMLInputElement>(null);
    const [mounted, setMounted] = useState(false);
    const [date, setDate] = useState("2 days ago");

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setUserImage(event.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleProfileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setProfileImage(event.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDownload = useCallback(async () => {
        if (!cardRef.current || downloading) return;
        setDownloading(true);

        try {
            const dataUrl = await toPng(cardRef.current, {
                quality: 1,
                pixelRatio: 2,
            });
            download(dataUrl, `quote-${Date.now()}.png`);
        } catch (err) {
            console.error('oops, something went wrong!', err);
            alert('Failed to generate image. Please try again.');
        } finally {
            setDownloading(false);
        }
    }, [downloading]);

    return (
        <div className="min-h-screen bg-[#020617] text-slate-200 font-sans">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 h-16 bg-slate-900/60 backdrop-blur-2xl border-b border-white/5 flex items-center justify-between px-6 z-50">
                <div className="flex items-center gap-4">
                    <Link href="/" className="p-2 hover:bg-slate-800 rounded-full transition-all">
                        <ArrowLeft size={20} />
                    </Link>
                    <div className="flex items-center gap-2">
                        <Camera className="text-emerald-400" size={24} />
                        <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">Social Quote Maker</span>
                    </div>
                </div>
                <button
                    onClick={handleDownload}
                    disabled={downloading}
                    className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] active:scale-95"
                >
                    <Download size={18} />
                    {downloading ? 'Exporting...' : 'Save Image'}
                </button>
            </header>

            <main className="pt-24 pb-12 px-4 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left: Editor */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-slate-900/40 p-6 rounded-[2rem] border border-white/5 shadow-2xl backdrop-blur-md">
                        <div className="flex items-center gap-3 mb-8 text-emerald-400">
                            <Layout size={20} />
                            <h2 className="font-bold uppercase text-xs tracking-[0.2em]">Editor Workspace</h2>
                        </div>

                        {/* Template Selector */}
                        <div className="mb-8">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4 block">Select Layout</label>
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => setActiveTemplate(1)}
                                    className={`p-3 rounded-2xl border transition-all ${activeTemplate === 1 ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'bg-slate-950/50 border-white/5 hover:border-white/10 text-slate-500'}`}
                                >
                                    <div className="aspect-[1.5/1] bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg mb-2 overflow-hidden flex items-center justify-center">
                                        <div className="w-8 h-4 bg-white/10 rounded-sm"></div>
                                    </div>
                                    <span className="text-xs font-bold">Glass Oasis</span>
                                </button>
                                <button
                                    onClick={() => setActiveTemplate(2)}
                                    className={`p-3 rounded-2xl border transition-all ${activeTemplate === 2 ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'bg-slate-950/50 border-white/5 hover:border-white/10 text-slate-500'}`}
                                >
                                    <div className="aspect-[1.5/1] bg-gradient-to-br from-indigo-900 to-black rounded-lg mb-2 overflow-hidden relative p-1">
                                        <div className="w-full h-full border border-white/20 rounded-sm flex items-center justify-center italic text-[6px]">Quote</div>
                                    </div>
                                    <span className="text-xs font-bold">Night Nature</span>
                                </button>
                                <button
                                    onClick={() => setActiveTemplate(3)}
                                    className={`p-3 rounded-2xl border transition-all ${activeTemplate === 3 ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'bg-slate-950/50 border-white/5 hover:border-white/10 text-slate-500'}`}
                                >
                                    <div className="aspect-[1.5/1] bg-black rounded-lg mb-2 overflow-hidden relative flex items-center justify-start">
                                        <div className="w-1/2 h-full bg-slate-800"></div>
                                        <div className="flex-1 p-1 space-y-1">
                                            <div className="w-2 h-2 bg-white/20 rounded-full self-end"></div>
                                            <div className="h-1 bg-white/10 rounded-sm"></div>
                                            <div className="h-1 w-2/3 bg-white/10 rounded-sm"></div>
                                        </div>
                                    </div>
                                    <span className="text-xs font-bold">Monochrome Focus</span>
                                </button>
                                <button
                                    onClick={() => setActiveTemplate(4)}
                                    className={`p-3 rounded-2xl border transition-all ${activeTemplate === 4 ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'bg-slate-950/50 border-white/5 hover:border-white/10 text-slate-500'}`}
                                >
                                    <div className="aspect-[1.5/1] bg-[#f8f7f4] rounded-lg mb-2 overflow-hidden relative flex flex-col p-2 border border-slate-700">
                                        <div className="flex items-center gap-1 mb-1">
                                            <div className="w-3 h-3 rounded-full border border-pink-400 bg-slate-300"></div>
                                            <div className="h-1 w-10 bg-slate-400 rounded-sm"></div>
                                        </div>
                                        <div className="w-full flex-1 bg-slate-300 rounded-sm mb-1"></div>
                                        <div className="h-1 w-full bg-slate-400 rounded-sm mb-[2px]"></div>
                                        <div className="h-1 w-2/3 bg-slate-400 rounded-sm"></div>
                                    </div>
                                    <span className="text-xs font-bold">Social Post</span>
                                </button>
                                <button
                                    onClick={() => setActiveTemplate(5)}
                                    className={`p-3 rounded-2xl border transition-all ${activeTemplate === 5 ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'bg-slate-950/50 border-white/5 hover:border-white/10 text-slate-500'}`}
                                >
                                    <div className="aspect-[1.5/1] bg-gray-400 rounded-lg mb-2 overflow-hidden relative flex flex-col items-center px-2 pt-5">
                                        <div className="w-6 h-6 rounded-full border-[3px] border-[#6b21ff] bg-slate-300 absolute top-2 z-10"></div>
                                        <div className="w-full flex-1 bg-white rounded-md flex flex-col justify-center items-center gap-[2px] px-2">
                                            <div className="h-[2px] w-full bg-gray-200"></div>
                                            <div className="h-[2px] w-3/4 bg-gray-200"></div>
                                        </div>
                                    </div>
                                    <span className="text-xs font-bold">Pop Card</span>
                                </button>
                                <button
                                    onClick={() => setActiveTemplate(6)}
                                    className={`p-3 rounded-2xl border transition-all ${activeTemplate === 6 ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'bg-slate-950/50 border-white/5 hover:border-white/10 text-slate-500'}`}
                                >
                                    <div className="aspect-[1.5/1] bg-white rounded-lg mb-2 overflow-hidden relative flex flex-col border border-slate-700">
                                        <div className="flex justify-between items-center p-1 border-b border-gray-200">
                                            <div className="flex items-center gap-1">
                                                <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                                                <div className="h-1 w-6 bg-slate-300 rounded-sm"></div>
                                            </div>
                                            <div className="w-1 h-0.5 bg-slate-400 rounded-full"></div>
                                        </div>
                                        <div className="flex-1 w-full bg-[#555] opacity-50 relative">
                                            {/* Checkerboard hint */}
                                            <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)', backgroundSize: '4px 4px', backgroundPosition: '0 0, 0 2px, 2px -2px, -2px 0px' }}></div>
                                        </div>
                                        <div className="p-1.5 space-y-1 bg-white">
                                            <div className="flex gap-1 mb-[2px]">
                                                <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                                                <div className="w-1.5 h-1.5 rounded-full border border-slate-400"></div>
                                            </div>
                                            <div className="h-0.5 w-1/3 bg-slate-300 rounded-sm"></div>
                                            <div className="h-0.5 w-full bg-slate-200 rounded-sm"></div>
                                        </div>
                                    </div>
                                    <span className="text-xs font-bold">Insta Post</span>
                                </button>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {(activeTemplate === 3 || activeTemplate === 4 || activeTemplate === 5 || activeTemplate === 6) && (
                                <div className="space-y-4">
                                    {(activeTemplate === 4 || activeTemplate === 5 || activeTemplate === 6) && (
                                        <div className="space-y-2">
                                            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                                                <Camera size={12} /> Profile Image
                                            </label>
                                            <div
                                                onClick={() => profileInputRef.current?.click()}
                                                className="w-full h-16 bg-slate-950/80 border-2 border-dashed border-white/10 rounded-2xl flex items-center justify-center gap-2 cursor-pointer hover:border-emerald-500/30 transition-all overflow-hidden group relative"
                                            >
                                                {profileImage ? (
                                                    <img
                                                        src={profileImage}
                                                        alt="Profile"
                                                        className="h-full w-16 object-cover opacity-60 group-hover:opacity-40 transition-opacity"
                                                    />
                                                ) : (
                                                    <span className="text-[10px] items-center font-bold text-slate-500 uppercase tracking-widest">Click to Upload</span>
                                                )}
                                                <input
                                                    ref={profileInputRef}
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleProfileUpload}
                                                    className="hidden"
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {(activeTemplate === 3 || activeTemplate === 4 || activeTemplate === 6) && (
                                        <div className="space-y-2">
                                            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                                                <Camera size={12} /> {(activeTemplate === 4 || activeTemplate === 6) ? 'Body Image' : 'Portrait Image'}
                                            </label>
                                            <div
                                                onClick={() => fileInputRef.current?.click()}
                                                className="w-full aspect-[4/3] bg-slate-950/80 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-emerald-500/30 transition-all overflow-hidden group relative"
                                            >
                                                <img
                                                    src={userImage || '/templates/monochrome-portrait.png'}
                                                    alt={activeTemplate === 4 ? 'Body' : 'Portrait'}
                                                    className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity"
                                                />
                                                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Camera size={24} className="text-white" />
                                                    <span className="text-[10px] items-center font-bold text-white uppercase tracking-widest mt-2">Change Image</span>
                                                </div>
                                                <input
                                                    ref={fileInputRef}
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleImageUpload}
                                                    className="hidden"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            <div>
                                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                                    <Quote size={12} /> The Content
                                </label>
                                <textarea
                                    value={quote}
                                    onChange={(e) => setQuote(e.target.value)}
                                    className="w-full bg-slate-950/80 border border-white/5 rounded-[1.5rem] p-5 text-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 outline-none transition-all resize-none min-h-[160px] text-sm leading-relaxed"
                                    placeholder="Type your inspiring quote here..."
                                />
                            </div>

                            <div>
                                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                                    <User size={12} /> Social Handle
                                </label>
                                <div className="relative">
                                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 font-medium">@</span>
                                    <input
                                        type="text"
                                        value={author}
                                        onChange={(e) => setAuthor(e.target.value)}
                                        className="w-full bg-slate-950/80 border border-white/5 rounded-full p-4 pl-10 text-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 outline-none transition-all text-sm"
                                        placeholder="yourname"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-emerald-500/5 p-5 rounded-2xl border border-emerald-500/10 flex gap-4 text-emerald-400/80 items-start">
                        <Sparkles className="shrink-0 mt-0.5" size={18} />
                        <p className="text-xs leading-relaxed font-medium">
                            <strong>New Feature:</strong> Use "Interactive" templates to create stunning visuals for your social channels.
                        </p>
                    </div>
                </div>

                {/* Right: Preview */}
                <div className="lg:col-span-8 flex flex-col items-center">
                    <div className="w-full max-w-2xl">
                        <div className="flex items-center justify-between mb-6 px-4">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">Canvas Preview</span>
                            <div className="flex gap-2">
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                            </div>
                        </div>

                        {/* Rendering based on Template */}
                        <div
                            ref={cardRef}
                            className={`w-full rounded-[2.5rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] relative bg-black transition-all duration-500 ${activeTemplate === 1 ? 'p-12 lg:p-20' : 'p-0'}`}
                        >
                            {activeTemplate === 1 ? (
                                <>
                                    {/* Template 1: Glass Oasis */}
                                    <div className="absolute inset-0 z-0">
                                        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 opacity-100"></div>
                                        <div className="absolute -bottom-[20%] -left-[10%] w-[120%] h-[120%] bg-emerald-500/20 blur-[120px] rounded-full"></div>
                                        <div className="absolute -top-[20%] -right-[10%] w-[120%] h-[120%] bg-indigo-500/10 blur-[120px] rounded-full"></div>
                                    </div>

                                    <div className="relative z-10 bg-white/5 backdrop-blur-xl border border-white/10 w-full max-w-2xl rounded-[2rem] p-10 lg:p-16 text-center flex flex-col items-center gap-8 my-10 shadow-2xl">
                                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/40">
                                            <Quote size={30} className="text-white fill-current" />
                                        </div>

                                        <p className="text-white text-2xl lg:text-4xl font-semibold leading-[1.4] italic break-words w-full">
                                            “{quote}”
                                        </p>

                                        <div className="mt-4 text-emerald-400 text-lg lg:text-xl font-black tracking-[0.15em] uppercase">
                                            @{author}
                                        </div>
                                    </div>
                                </>
                            ) : activeTemplate === 2 ? (
                                <div className="relative min-h-[900px] w-full flex flex-col items-center justify-center px-16 py-32 text-center transition-all">
                                    {/* Template 2: Night Nature (Vertical Portrait Style) */}
                                    <div className="absolute inset-0 z-0 overflow-hidden">
                                        {/* Sky: Deep dark nature gradient with stars */}
                                        <div className="absolute inset-0 bg-gradient-to-b from-[#081521] via-[#050a11] to-black"></div>

                                        {/* Stars and Moon Glow */}
                                        <div className="absolute top-20 right-20 w-80 h-80 bg-blue-400/10 blur-[100px] rounded-full"></div>
                                        <div className="absolute top-40 left-20 w-32 h-32 bg-indigo-500/5 blur-[80px] rounded-full"></div>

                                        {/* Animated Stars */}
                                        <div className="absolute inset-0 opacity-40">
                                            {mounted && [...Array(50)].map((_, i) => (
                                                <div
                                                    key={i}
                                                    className="absolute bg-white rounded-full animate-pulse"
                                                    style={{
                                                        width: Math.random() * 2 + 1 + 'px',
                                                        height: Math.random() * 2 + 1 + 'px',
                                                        top: Math.random() * 70 + '%',
                                                        left: Math.random() * 100 + '%',
                                                        animationDelay: Math.random() * 5 + 's',
                                                        animationDuration: Math.random() * 3 + 2 + 's'
                                                    }}
                                                />
                                            ))}
                                        </div>

                                        {/* Silhouette Mountains & Lake Reflection */}
                                        <div className="absolute bottom-0 left-0 right-0 h-[40%]">
                                            {/* Silhouette Gradient */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black via-[#0a0a0a] to-transparent opacity-80"></div>
                                            {/* Lake Reflection Effect */}
                                            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-blue-500/5 blur-[120px] rounded-[100%] translate-y-1/2 scale-150"></div>
                                        </div>
                                    </div>

                                    {/* Design Elements: Lines and Large Quotes */}
                                    <div className="relative z-10 w-full max-w-lg">
                                        {/* Dynamic Lines and Quote Icons */}
                                        <div className="absolute -top-16 left-0 flex flex-col items-start opacity-90 transform -translate-x-4">
                                            <div className="flex items-center gap-2">
                                                <div className="flex items-center justify-center">
                                                    <Quote size={54} className="text-white fill-current" />
                                                </div>
                                                <div className="h-[2px] w-28 bg-white/30 rounded-full mt-2"></div>
                                            </div>
                                            <div className="w-[2px] h-20 bg-white/30 ml-2 -mt-1 rounded-full"></div>
                                        </div>

                                        <div className="absolute -bottom-16 right-0 flex flex-col items-end opacity-90 transform translate-x-4">
                                            <div className="w-[2px] h-20 bg-white/30 mr-2 rounded-full"></div>
                                            <div className="flex items-center gap-2 -mt-1">
                                                <div className="h-[2px] w-28 bg-white/30 rounded-full mb-2"></div>
                                                <div className="flex items-center justify-center rotate-180">
                                                    <Quote size={54} className="text-white fill-current" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="px-6 py-12">
                                            <p className="text-white text-3xl lg:text-4xl font-serif leading-[1.6] mb-12 drop-shadow-2xl antialiased">
                                                "{quote}"
                                            </p>

                                            <div className="mt-12 flex flex-col items-center gap-4">
                                                <div className="h-px w-12 bg-white/20"></div>
                                                <span className="text-white/80 text-xl font-medium tracking-widest italic drop-shadow-md">
                                                    @{author}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : activeTemplate === 4 ? (
                                <div className="relative w-full bg-[#f4f3ee] rounded-[2.5rem] p-6 lg:p-8 flex flex-col transition-all text-left shadow-inner">
                                    {/* Template 4: Social Post */}
                                    <div className="flex items-center gap-3 mb-5 px-2">
                                        <div className="w-16 h-16 rounded-full p-[3px] bg-gradient-to-tr from-[#ff33e0] via-[#ff6be8] to-[#9933ff] shrink-0">
                                            <img
                                                src={profileImage || '/templates/monochrome-portrait.png'}
                                                alt="Profile"
                                                className="w-full h-full object-cover rounded-full border-[3px] border-[#f4f3ee]"
                                            />
                                        </div>
                                        <span className="text-[#4a4a4a] text-lg lg:text-xl font-serif tracking-wide truncate">
                                            @{author}
                                        </span>
                                    </div>

                                    <div className="w-full mb-5">
                                        <img
                                            src={userImage || '/templates/monochrome-portrait.png'}
                                            alt="Body"
                                            className="w-full h-auto max-h-[600px] object-cover rounded-md shadow-sm"
                                        />
                                    </div>

                                    <div className="px-2">
                                        <p className="text-[#3b3b3b] text-base lg:text-[1.15rem] font-serif leading-[1.6] antialiased">
                                            {quote}
                                        </p>
                                    </div>
                                </div>
                            ) : activeTemplate === 5 ? (
                                <div className="relative w-full min-h-[500px] bg-[#9e9e9e] p-12 lg:p-20 flex flex-col items-center justify-center transition-all shadow-inner">
                                    {/* Template 5: Pop Card */}
                                    <div className="relative bg-white w-full max-w-[90%] rounded-[2.5rem] p-10 lg:p-14 text-center shadow-[0_10px_40px_rgba(0,0,0,0.1)] mt-8">
                                        <div className="absolute -top-[3.5rem] left-1/2 -translate-x-1/2 w-[7rem] h-[7rem] rounded-full border-[8px] border-[#6b21ff] overflow-hidden bg-slate-200">
                                            <img
                                                src={profileImage || '/templates/monochrome-portrait.png'}
                                                alt="Profile"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>

                                        <p className="text-[#1a1a1a] text-xl lg:text-[1.5rem] font-medium leading-[1.6] mt-4 mb-8">
                                            {quote}
                                        </p>

                                        <div className="text-right text-[#555555] text-sm lg:text-base font-medium pr-4">
                                            @{author}
                                        </div>
                                    </div>
                                </div>
                            ) : activeTemplate === 6 ? (
                                <div className="relative w-full min-h-[500px] bg-neutral-900 p-8 flex flex-col items-center justify-center transition-all shadow-inner">
                                    {/* Template 6: Insta Post */}
                                    <div className="bg-white w-full max-w-[420px] rounded-[1.2rem] overflow-hidden shadow-2xl flex flex-col font-sans mb-4">
                                        {/* Header */}
                                        <div className="flex items-center justify-between px-3 py-3 border-b border-gray-100">
                                            <div className="flex items-center gap-2">
                                                <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden shrink-0">
                                                    <img
                                                        src={profileImage || '/templates/monochrome-portrait.png'}
                                                        alt="Profile"
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <span className="text-[#262626] font-semibold text-sm tracking-tight truncate max-w-[200px]">
                                                    {author || 'username'}
                                                </span>
                                            </div>
                                            <MoreHorizontal size={20} className="text-[#262626] shrink-0" />
                                        </div>

                                        {/* Main Image */}
                                        <div className="w-full aspect-square bg-gray-100 relative">
                                            {/* Checkerboard Pattern underneath */}
                                            <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(45deg, #e5e5e5 25%, transparent 25%), linear-gradient(-45deg, #e5e5e5 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e5e5e5 75%), linear-gradient(-45deg, transparent 75%, #e5e5e5 75%)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px' }}></div>
                                            <img
                                                src={userImage || '/templates/monochrome-portrait.png'}
                                                alt="Post Image"
                                                className="w-full h-full object-cover relative z-10"
                                            />
                                        </div>

                                        {/* Actions */}
                                        <div className="px-4 py-3 bg-white">
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="flex items-center gap-4 text-[#262626]">
                                                    <Heart size={26} className="text-[#ff3040] fill-[#ff3040]" />
                                                    <MessageCircle size={26} className="text-[#262626] stroke-[1.5] -scale-x-100" />
                                                    <Send size={26} className="text-[#262626] stroke-[1.5] -rotate-12 transform -translate-y-1" />
                                                </div>
                                                <div className="flex gap-1.5 translate-x-3">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-[#3897f0]"></div>
                                                    <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                                                    <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                                                </div>
                                                <Bookmark size={26} className="text-[#262626] stroke-[1.5]" />
                                            </div>

                                            <div className="text-[#262626] font-semibold text-sm mb-1.5">
                                                9,311 likes
                                            </div>

                                            <div className="text-sm text-[#262626] mb-2 leading-[1.3]">
                                                <span className="font-semibold mr-1.5">{author || 'username'}</span>
                                                <span>{quote}</span> <span className="text-[#00376b]">#carddraw</span>
                                            </div>

                                            <div className="text-gray-500 text-sm mb-1 cursor-pointer">
                                                View all 987 comments
                                            </div>

                                            <div className="text-gray-400 text-[10px] uppercase tracking-wide mt-1">
                                                {date || 'date'}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="relative w-full min-h-[500px] flex items-stretch bg-[#050505] transition-all">
                                    {/* Template 3: Monochrome Focus */}
                                    <div className="w-[40%] relative shrink-0">
                                        <img
                                            src={userImage || '/templates/monochrome-portrait.png'}
                                            alt="Profile"
                                            className="absolute inset-0 w-full h-full object-cover contrast-125 brightness-90 saturate-0"
                                        />
                                        {/* Vignette effect from right */}
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/50 to-[#050505]"></div>
                                    </div>

                                    <div className="w-[60%] flex flex-col justify-center py-16 px-10 lg:px-14 text-left relative z-10 shrink-0">
                                        <div className="max-w-lg">
                                            {/* Quote Icon Inline */}
                                            <div className="w-12 h-12 lg:w-14 lg:h-14 bg-white rounded-full flex items-center justify-center text-black mb-8 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                                                <Quote size={20} className="fill-current text-black lg:scale-125" />
                                            </div>

                                            <p className="text-white/95 text-2xl lg:text-[1.75rem] font-serif font-medium leading-relaxed mb-10 break-words antialiased">
                                                "{quote}"
                                            </p>

                                            <div className="h-[2px] w-16 bg-white/20 mb-8 rounded-full"></div>

                                            <div className="text-white/60 text-sm lg:text-base font-bold tracking-[0.25em] uppercase">
                                                @{author}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="mt-8 bg-white/5 border border-white/5 p-4 rounded-2xl">
                            <p className="text-center text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">
                                Smart Canvas: Auto-adjusting for best results
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
