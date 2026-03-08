'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import { toPng } from 'html-to-image';
import download from 'downloadjs';
import { Download, ArrowLeft, Layout, Sparkles, Type, Moon, Star, Camera } from 'lucide-react';
import Link from 'next/link';
import './eid-special.css';

export default function EidSpecialPage() {
    const cardRef = useRef<HTMLDivElement>(null);
    const [title, setTitle] = useState("Eid Mubarak");
    const [message, setMessage] = useState("May Allah flood your life with happiness, your heart with love, your mind with wisdom.\nWishing you a very Happy Eid");
    const [activeTemplate, setActiveTemplate] = useState(1);
    const [downloading, setDownloading] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [userImage, setUserImage] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const previewContainerRef = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(1);
    const [handle, setHandle] = useState("@reallygreatsite");
    const [year, setYear] = useState("1446 H");

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setUserImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    useEffect(() => {
        setMounted(true);

        const updateScale = () => {
            if (previewContainerRef.current) {
                const { width } = previewContainerRef.current.getBoundingClientRect();
                setScale(width / 1080);
            }
        };

        updateScale();
        window.addEventListener('resize', updateScale);
        // Small delay to ensure layout is complete before calculating initial scale
        setTimeout(updateScale, 100);

        return () => window.removeEventListener('resize', updateScale);
    }, []);

    const handleDownload = useCallback(async () => {
        if (!cardRef.current || downloading) return;
        setDownloading(true);

        try {
            const dataUrl = await toPng(cardRef.current, {
                quality: 1,
                pixelRatio: 2,
                style: {
                    transform: 'scale(1)',
                    transformOrigin: 'top left'
                }
            });
            download(dataUrl, `eid-special-${Date.now()}.png`);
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
                        <Moon className="text-amber-400" size={24} />
                        <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-amber-500">Eid Special Creator</span>
                    </div>
                </div>
                <button
                    onClick={handleDownload}
                    disabled={downloading}
                    className="bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-white px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(217,119,6,0.3)] active:scale-95"
                >
                    <Download size={18} />
                    {downloading ? 'Exporting...' : 'Save Card'}
                </button>
            </header>

            <main className="pt-24 pb-12 px-4 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left: Editor */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-slate-900/40 p-6 rounded-[2rem] border border-white/5 shadow-2xl backdrop-blur-md">
                        <div className="flex items-center gap-3 mb-8 text-amber-400">
                            <Layout size={20} />
                            <h2 className="font-bold uppercase text-xs tracking-[0.2em]">Editor Workspace</h2>
                        </div>

                        {/* Template Selector */}
                        <div className="mb-8">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4 block">Select Layout</label>
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => setActiveTemplate(1)}
                                    className={`p-3 rounded-2xl border transition-all ${activeTemplate === 1 ? 'bg-amber-500/10 border-amber-500/50 text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.1)]' : 'bg-slate-950/50 border-white/5 hover:border-white/10 text-slate-500'}`}
                                >
                                    <div className="aspect-square bg-[#fbf9f4] border-2 border-slate-700 rounded-lg mb-2 overflow-hidden flex flex-col items-center justify-between p-2">
                                        <div className="flex justify-between w-full px-1">
                                            <div className="w-1 h-3 bg-slate-800"></div>
                                            <div className="w-2 h-4 bg-amber-600 rounded-sm"></div>
                                            <div className="w-1 h-3 bg-slate-800"></div>
                                        </div>
                                        <div className="w-3/4 h-2 bg-slate-800"></div>
                                        <div className="w-full flex justify-center gap-1 items-end h-6">
                                            <div className="w-1 h-4 bg-slate-800"></div>
                                            <div className="w-3 h-5 bg-amber-600 rounded-t-lg"></div>
                                            <div className="w-5 h-6 bg-slate-800 rounded-t-full"></div>
                                            <div className="w-3 h-5 bg-amber-600 rounded-t-lg"></div>
                                            <div className="w-1 h-4 bg-slate-800"></div>
                                        </div>
                                    </div>
                                    <span className="text-xs font-bold">Royal Mosque</span>
                                </button>
                                <button
                                    onClick={() => setActiveTemplate(2)}
                                    className={`p-3 rounded-2xl border transition-all ${activeTemplate === 2 ? 'bg-amber-500/10 border-amber-500/50 text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.1)]' : 'bg-slate-950/50 border-white/5 hover:border-white/10 text-slate-500'}`}
                                >
                                    <div className="aspect-square bg-[#fbf9f4] border-2 border-slate-700 rounded-lg mb-2 overflow-hidden relative flex flex-col items-center justify-center p-2">
                                        <div className="absolute top-[20%] left-0 w-full h-[30%] bg-[#8fb0a6]"></div>
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 border-white bg-slate-300 z-10"></div>
                                        <div className="absolute bottom-4 w-3/4 h-1 bg-[#8b3a32] rounded-sm"></div>
                                        <div className="absolute bottom-2 w-1/2 h-0.5 bg-slate-400 rounded-sm"></div>
                                    </div>
                                    <span className="text-xs font-bold">Elegant Frame</span>
                                </button>
                                <button
                                    onClick={() => setActiveTemplate(3)}
                                    className={`p-3 rounded-2xl border transition-all ${activeTemplate === 3 ? 'bg-amber-500/10 border-amber-500/50 text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.1)]' : 'bg-slate-950/50 border-white/5 hover:border-white/10 text-slate-500'}`}
                                >
                                    <div className="aspect-square bg-[#7a5933] border-2 border-slate-700 rounded-lg mb-2 overflow-hidden relative flex flex-col items-center justify-center p-2">
                                        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[#dcb16e] rounded-bl-3xl"></div>
                                        <div className="absolute bottom-0 left-0 w-[60%] aspect-square bg-slate-200 rounded-tr-full z-10"></div>
                                        <div className="absolute bottom-0 w-full h-[20%] bg-[#c5a15b] z-20"></div>
                                    </div>
                                    <span className="text-xs font-bold">Golden Mosque</span>
                                </button>
                                <button
                                    onClick={() => setActiveTemplate(4)}
                                    className={`p-3 rounded-2xl border transition-all ${activeTemplate === 4 ? 'bg-amber-500/10 border-amber-500/50 text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.1)]' : 'bg-slate-950/50 border-white/5 hover:border-white/10 text-slate-500'}`}
                                >
                                    <div className="aspect-square bg-[#3c3a38] border-2 border-slate-700 rounded-lg mb-2 overflow-hidden relative flex flex-col p-2">
                                        <div className="absolute top-0 right-0 w-1/2 h-1/2 flex gap-1 justify-end pt-1 pr-1">
                                            <div className="w-1 h-2 bg-amber-500"></div><div className="w-1 h-3 bg-amber-500"></div><div className="w-1 h-2 bg-amber-500"></div>
                                        </div>
                                        <div className="absolute bottom-0 w-full h-[30%] bg-[#e3ae1f] rounded-tl-full"></div>
                                        <div className="absolute bottom-2 left-[-10%] w-[60%] h-[70%] bg-slate-200 rounded-full border border-white z-10"></div>
                                    </div>
                                    <span className="text-xs font-bold">Modern Contrast</span>
                                </button>
                                <button
                                    onClick={() => setActiveTemplate(5)}
                                    className={`p-3 rounded-2xl border transition-all ${activeTemplate === 5 ? 'bg-amber-500/10 border-amber-500/50 text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.1)]' : 'bg-slate-950/50 border-white/5 hover:border-white/10 text-slate-500'}`}
                                >
                                    <div className="aspect-square bg-white border-2 border-slate-700 rounded-lg mb-2 overflow-hidden relative flex flex-col p-2">
                                        <div className="absolute top-0 w-full h-[40%] bg-[#085a49] flex justify-center items-end border-b-[3px] border-amber-500 relative">
                                            <div className="absolute bottom-0 w-[60%] h-[80%] bg-white rounded-t-full border-t-[3px] border-amber-500 border-x-[3px]"></div>
                                        </div>
                                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70%] h-[50%] bg-slate-200 z-10"></div>
                                    </div>
                                    <span className="text-xs font-bold">Emerald Arch</span>
                                </button>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {(activeTemplate === 2 || activeTemplate === 3 || activeTemplate === 4 || activeTemplate === 5) && (
                                <div>
                                    <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                                        <Camera size={12} /> Photo
                                    </label>
                                    <div
                                        onClick={() => fileInputRef.current?.click()}
                                        className="w-full h-24 bg-slate-950/80 border-2 border-dashed border-white/10 rounded-2xl flex items-center justify-center gap-2 cursor-pointer hover:border-amber-500/30 transition-all overflow-hidden group relative"
                                    >
                                        {userImage ? (
                                            <img
                                                src={userImage}
                                                alt="Upload"
                                                className="h-full w-24 object-cover opacity-60 group-hover:opacity-40 transition-opacity"
                                            />
                                        ) : (
                                            <span className="text-[10px] items-center font-bold text-slate-500 uppercase tracking-widest text-center px-4">Upload Main Photo</span>
                                        )}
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

                            <div>
                                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                                    <Type size={12} /> Header Text
                                </label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full bg-slate-950/80 border border-white/5 rounded-full p-4 text-slate-200 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500/50 outline-none transition-all text-sm font-serif"
                                    placeholder="Eid Mubarak"
                                />
                            </div>

                            {(activeTemplate === 2 || activeTemplate === 3 || activeTemplate === 4 || activeTemplate === 5) && (
                                <div>
                                    <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                                        <Type size={12} /> Subtitle / Handle
                                    </label>
                                    <input
                                        type="text"
                                        value={handle}
                                        onChange={(e) => setHandle(e.target.value)}
                                        className="w-full bg-slate-950/80 border border-white/5 rounded-full p-4 text-slate-200 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500/50 outline-none transition-all text-sm font-sans"
                                        placeholder="@reallygreatsite"
                                    />
                                </div>
                            )}

                            {(activeTemplate === 3 || activeTemplate === 4 || activeTemplate === 5) && (
                                <div>
                                    <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                                        <Type size={12} /> Year / Badge Text
                                    </label>
                                    <input
                                        type="text"
                                        value={year}
                                        onChange={(e) => setYear(e.target.value)}
                                        className="w-full bg-slate-950/80 border border-white/5 rounded-full p-4 text-slate-200 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500/50 outline-none transition-all text-sm font-sans"
                                        placeholder="1446 H"
                                    />
                                </div>
                            )}

                            <div>
                                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                                    <Type size={12} /> Greeting Message
                                </label>
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    className={`w-full bg-slate-950/80 border border-white/5 rounded-[1.5rem] p-5 text-slate-200 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500/50 outline-none transition-all resize-none ${(activeTemplate === 2 || activeTemplate === 3 || activeTemplate === 4 || activeTemplate === 5) ? 'min-h-[100px]' : 'min-h-[160px]'} text-sm leading-relaxed font-serif`}
                                    placeholder="Your heartfelt message..."
                                />
                            </div>
                        </div>
                    </div>

                    <div className="bg-amber-500/5 p-5 rounded-2xl border border-amber-500/10 flex gap-4 text-amber-400/80 items-start">
                        <Sparkles className="shrink-0 mt-0.5" size={18} />
                        <p className="text-xs leading-relaxed font-medium">
                            <strong>Note:</strong> Download the card as a high-quality square image to share natively on Facebook, Instagram, or WhatsApp.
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
                            ref={previewContainerRef}
                            className="w-full aspect-square overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] rounded-[2.5rem]"
                        >
                            <div
                                ref={cardRef}
                                className="w-full h-full relative transition-all duration-0 bg-[#fbf9f4] overflow-hidden"
                                style={{
                                    width: '1080px',
                                    height: '1080px',
                                    transform: `scale(${scale})`,
                                    transformOrigin: 'top left'
                                }}
                            >
                                {activeTemplate === 1 && (
                                    <>
                                        {/* CSS Islamic Pattern Background */}
                                        <div
                                            className="absolute inset-0 opacity-[0.03] z-0"
                                            style={{
                                                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l4.5 13.5L48 4.5l-9 12 13.5-4.5-4.5 13.5h12l-12 9 13.5 4.5-13.5-4.5L48 55.5l-9-12-4.5 13.5L30 60l-4.5-13.5-9 12-4.5-13.5 13.5 4.5-12-9h12L4.5 46.5l13.5 4.5L9 55.5l13.5-4.5-9 12 4.5-13.5L30 60zm0-15l-4.5-4.5 4.5-4.5 4.5 4.5-4.5 4.5z' fill='%231c3041' fill-rule='evenodd'/%3E%3C/svg%3E")`,
                                                backgroundSize: '80px 80px'
                                            }}
                                        ></div>

                                        {/* Bunting and Lanterns Layer */}
                                        <div className="absolute top-0 left-0 w-full h-[30%] z-10 pointer-events-none">
                                            {/* Bunting String 1 */}
                                            <svg className="absolute w-[120%] -left-[10%] top-4 h-24" preserveAspectRatio="none" viewBox="0 0 100 20">
                                                <path d="M0 0 Q50 20 100 0" fill="none" stroke="#1c3041" strokeWidth="0.5" />
                                            </svg>
                                            {/* Bunting String 2 */}
                                            <svg className="absolute w-[110%] -left-[5%] top-12 h-16" preserveAspectRatio="none" viewBox="0 0 100 20">
                                                <path d="M0 0 Q50 20 100 0" fill="none" stroke="#1c3041" strokeWidth="0.5" />
                                            </svg>

                                            <div className="absolute top-[8%] left-[10%] w-6 h-12 flex flex-col items-center">
                                                <div className="w-[1px] h-4 bg-[#1c3041]"></div>
                                                <div className="w-5 h-8 bg-[#1c3041] rounded-t-full rounded-b-md relative flex justify-center items-center">
                                                    <div className="w-3 h-5 bg-[#d1a533] rounded-sm"></div>
                                                    <div className="absolute -bottom-1 w-2 h-1 bg-[#1c3041]"></div>
                                                </div>
                                            </div>

                                            <div className="absolute top-[22%] left-[25%] w-8 h-16 flex flex-col items-center">
                                                <div className="w-[1px] h-6 bg-[#1c3041]"></div>
                                                <div className="w-6 h-10 bg-[#1c3041] rounded-t-full rounded-b-md relative flex justify-center items-center">
                                                    <div className="w-3.5 h-6 bg-[#d1a533] rounded-sm"></div>
                                                    <div className="absolute -bottom-1.5 w-2 h-1.5 bg-[#1c3041]"></div>
                                                </div>
                                            </div>

                                            <div className="absolute top-[18%] right-[32%] w-6 h-14 flex flex-col items-center">
                                                <div className="w-[1px] h-5 bg-[#1c3041]"></div>
                                                <div className="w-5 h-9 bg-[#1c3041] rounded-t-full rounded-b-md relative flex justify-center items-center">
                                                    <div className="w-3 h-5 bg-[#d1a533] rounded-sm"></div>
                                                    <div className="absolute -bottom-1 w-2 h-1 bg-[#1c3041]"></div>
                                                </div>
                                            </div>

                                            <div className="absolute top-[5%] right-[10%] w-7 h-14 flex flex-col items-center">
                                                <div className="w-[1px] h-5 bg-[#1c3041]"></div>
                                                <div className="w-6 h-9 bg-[#1c3041] rounded-t-full rounded-b-md relative flex justify-center items-center">
                                                    <div className="w-3 h-5 bg-[#d1a533] rounded-sm"></div>
                                                    <div className="absolute -bottom-1 w-2 h-1 bg-[#1c3041]"></div>
                                                </div>
                                            </div>

                                            {/* Flags */}
                                            <div className="absolute top-[12%] left-[15%] w-3 h-4 bg-[#d1a533] transform rotate-12"></div>
                                            <div className="absolute top-[15%] left-[35%] w-3 h-4 bg-[#1c3041] transform rotate-[-5deg]"></div>
                                            <div className="absolute top-[11.5%] left-[50%] w-3 h-4 bg-[#d1a533] transform rotate-[10deg]"></div>
                                            <div className="absolute top-[11%] right-[40%] w-3 h-4 bg-[#1c3041] transform rotate-[15deg]"></div>
                                            <div className="absolute top-[8%] right-[20%] w-3 h-4 bg-[#d1a533] transform rotate-[-10deg]"></div>
                                        </div>

                                        {/* Content Layer */}
                                        <div className="relative z-20 flex flex-col items-center text-center mt-[30%] px-12">
                                            <h1
                                                className="text-7xl font-bold text-[#1c3041] mb-4 font-serif"
                                                style={{ letterSpacing: '-0.02em', textShadow: '0 2px 10px rgba(0,0,0,0.05)' }}
                                            >
                                                {title}
                                            </h1>

                                            {/* Divider */}
                                            <div className="flex items-center gap-2 w-full max-w-[80%] mx-auto mb-6">
                                                <div className="h-px bg-[#1c3041] flex-1 opacity-50"></div>
                                                <div className="w-2.5 h-2.5 bg-[#1c3041] transform rotate-45"></div>
                                                <div className="h-px bg-[#1c3041] flex-1 opacity-50"></div>
                                            </div>

                                            <p className="text-[#1c3041]/80 text-xl font-medium leading-relaxed font-serif max-w-[85%] mx-auto whitespace-pre-wrap">
                                                {message}
                                            </p>
                                        </div>

                                        {/* Bottom Mosque Illustration */}
                                        <div className="absolute bottom-0 left-0 w-full h-[35%] z-30 flex items-end justify-center pointer-events-none">
                                            {/* Complex CSS Mosque Construction to match the intricate style */}
                                            {/* Left Minaret */}
                                            <div className="absolute bottom-0 left-[6%] w-[10%] h-[75%] flex flex-col items-center">
                                                <div className="text-[#1c3041] text-[10px] absolute -top-4"><Moon size={14} fill="currentColor" className="text-[#1c3041] ml-2 -mb-1 transform -rotate-12" /></div>
                                                <div className="w-[20%] h-[5%] bg-[#1c3041] rounded-t-full"></div>
                                                <div className="w-[80%] h-[15%] rounded-full bg-[#d1a533] relative overflow-hidden flex items-center justify-center">
                                                    <div className="w-full h-full border-[2px] border-[#1c3041] rounded-full absolute"></div>
                                                    <div className="w-[80%] h-full bg-[#1c3041] rounded-full"></div>
                                                </div>
                                                <div className="w-[45%] h-[80%] bg-[#1c3041] border-x-2 border-white/20 flex flex-col items-center gap-2 pt-4">
                                                    <div className="w-1.5 h-3 bg-[#d1a533] rounded-t-full"></div>
                                                    <div className="w-1.5 h-3 bg-[#fbf9f4] rounded-t-full mt-4"></div>
                                                    <div className="w-1.5 h-3 bg-[#d1a533] rounded-t-full mt-4"></div>
                                                </div>
                                            </div>

                                            {/* Middle-Left Dome */}
                                            <div className="absolute bottom-0 left-[20%] w-[18%] h-[55%] flex flex-col items-center justify-end">
                                                <div className="w-[70%] h-[40%] bg-[#d1a533] rounded-t-[100%] rounded-b-lg border-2 border-[#1c3041] flex justify-center relative overflow-hidden">
                                                    <div className="absolute inset-0 bg-[#1c3041] opacity-90 rounded-t-[100%] m-1"></div>
                                                    <div className="absolute bottom-0 w-full h-[30%] border-t border-[#d1a533] flex justify-around items-end pb-1">
                                                        <div className="w-1 h-2 bg-[#d1a533] rounded-t-sm"></div>
                                                        <div className="w-1 h-2 bg-[#d1a533] rounded-t-sm"></div>
                                                    </div>
                                                </div>
                                                <div className="w-[100%] h-[45%] bg-[#1c3041] px-2 flex justify-center items-end border-t-[3px] border-[#d1a533]">
                                                    <div className="w-[40%] h-[70%] bg-[#fbf9f4] rounded-t-full border-t-[2px] border-[#d1a533] border-x-[2px]"></div>
                                                </div>
                                            </div>

                                            {/* Center Grand Dome */}
                                            <div className="absolute bottom-0 left-[50%] -translate-x-[50%] w-[40%] h-[85%] flex flex-col items-center mb-0">
                                                <div className="text-[#1c3041] text-xs absolute top-2"><Moon size={20} fill="currentColor" className="text-[#1c3041]" /></div>
                                                <div className="w-[2px] h-4 bg-[#1c3041] mt-[26px]"></div>

                                                <div className="w-[85%] h-[40%] rounded-t-[100%] bg-[#d1a533] relative overflow-hidden flex items-end justify-center py-2 shadow-xl border-[4px] border-[#1c3041]">
                                                    {/* Geometric Pattern Overlay on Dome */}
                                                    <div className="absolute inset-0 bg-[#1c3041]/90 rounded-t-[100%]"></div>
                                                    <div className="absolute inset-0 border-[2px] border-[rgba(209,165,51,0.5)] rounded-t-[100%] scale-90"></div>
                                                    <div className="absolute inset-0" style={{
                                                        backgroundImage: 'radial-gradient(circle at 50% 100%, #d1a533 2px, transparent 3px)',
                                                        backgroundSize: '15px 15px',
                                                        opacity: 0.6
                                                    }}></div>
                                                </div>

                                                <div className="w-[100%] h-[15%] bg-[#1c3041] border-y-[6px] border-[#d1a533] flex justify-around px-8 py-1 items-center gap-1 z-10">
                                                    {[...Array(9)].map((_, i) => (
                                                        <div key={i} className="w-[8%] h-full bg-[#fbf9f4] rounded-full opacity-90 border border-[#1c3041]"></div>
                                                    ))}
                                                </div>
                                                <div className="w-[95%] h-[35%] bg-[#1c3041] flex items-end justify-center pb-0 border-x-[2px] border-[#d1a533]">
                                                    <div className="w-[30%] h-[75%] bg-[#fbf9f4] rounded-t-[2rem] border-[4px] border-[#d1a533] flex items-end justify-center">
                                                        <div className="w-[70%] h-[80%] bg-[#1c3041]/10 rounded-t-[1.5rem] border-t-[2px] border-[#1c3041]"></div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Middle-Right Dome */}
                                            <div className="absolute bottom-0 right-[20%] w-[18%] h-[55%] flex flex-col items-center justify-end">
                                                <div className="w-[70%] h-[40%] bg-[#d1a533] rounded-t-[100%] rounded-b-lg border-2 border-[#1c3041] flex justify-center relative overflow-hidden">
                                                    <div className="absolute inset-0 bg-[#1c3041] opacity-90 rounded-t-[100%] m-1"></div>
                                                    <div className="absolute bottom-0 w-full h-[30%] border-t border-[#d1a533] flex justify-around items-end pb-1">
                                                        <div className="w-1 h-2 bg-[#d1a533] rounded-t-sm"></div>
                                                        <div className="w-1 h-2 bg-[#d1a533] rounded-t-sm"></div>
                                                    </div>
                                                </div>
                                                <div className="w-[100%] h-[45%] bg-[#1c3041] px-2 flex justify-center items-end border-t-[3px] border-[#d1a533]">
                                                    <div className="w-[40%] h-[70%] bg-[#fbf9f4] rounded-t-full border-t-[2px] border-[#d1a533] border-x-[2px]"></div>
                                                </div>
                                            </div>

                                            {/* Right Minaret */}
                                            <div className="absolute bottom-0 right-[6%] w-[10%] h-[75%] flex flex-col items-center">
                                                <div className="text-[#1c3041] text-[10px] absolute -top-4"><Moon size={14} fill="currentColor" className="text-[#1c3041] mr-2 -mb-1 transform rotate-12" /></div>
                                                <div className="w-[20%] h-[5%] bg-[#1c3041] rounded-t-full"></div>
                                                <div className="w-[80%] h-[15%] rounded-full bg-[#d1a533] relative overflow-hidden flex items-center justify-center">
                                                    <div className="w-full h-full border-[2px] border-[#1c3041] rounded-full absolute"></div>
                                                    <div className="w-[80%] h-full bg-[#1c3041] rounded-full"></div>
                                                </div>
                                                <div className="w-[45%] h-[80%] bg-[#1c3041] border-x-2 border-white/20 flex flex-col items-center gap-2 pt-4">
                                                    <div className="w-1.5 h-3 bg-[#d1a533] rounded-t-full"></div>
                                                    <div className="w-1.5 h-3 bg-[#fbf9f4] rounded-t-full mt-4"></div>
                                                    <div className="w-1.5 h-3 bg-[#d1a533] rounded-t-full mt-4"></div>
                                                </div>
                                            </div>

                                            {/* Base line */}
                                            <div className="absolute bottom-0 left-0 w-full h-2 bg-[#1c3041] z-40 border-t border-[rgba(255,255,255,0.1)]"></div>
                                        </div>
                                    </>
                                )}

                                {activeTemplate === 2 && (
                                    <>
                                        {/* Background base */}
                                        <div className="absolute inset-0 bg-[#fbfbfb] z-0">
                                            {/* Faint cloudy texture */}
                                            <div className="absolute inset-0 opacity-[0.2]" style={{
                                                backgroundImage: 'radial-gradient(circle at 20% 20%, #e0e0e0 0%, transparent 40%), radial-gradient(circle at 80% 80%, #e0e0e0 0%, transparent 40%)',
                                                filter: 'blur(30px)'
                                            }}></div>
                                        </div>

                                        {/* Ornate Gold Pattern Band */}
                                        <div className="absolute top-[22%] left-0 w-full h-[28%] bg-[#83b0a7] border-y-[6px] border-[#d4af37] z-10 flex items-center justify-center overflow-hidden shadow-lg">

                                            {/* Complex Islamic Geometric SVG Pattern inside the band */}
                                            <div className="absolute inset-0 opacity-80" style={{
                                                backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0l5 15 15 5-15 5-5 15-5-15-15-5 15-5z M80 40l-5-15-15-5 15-5 5-15 5 15 15 5-15 5z M0 40l5 15 15 5-15 5-5 15-5-15-15-5 15-5z M40 80l5-15 15-5-15-5-5-15-5 15-15 5 15 5z' fill='none' stroke='%23d4af37' stroke-width='1.5'/%3E%3Ccircle cx='40' cy='40' r='25' fill='none' stroke='%23d4af37' stroke-width='1'/%3E%3Cpath d='M22.3 22.3L57.7 57.7M22.3 57.7L57.7 22.3' stroke='%23d4af37' stroke-width='1'/%3E%3C/svg%3E")`,
                                                backgroundSize: '80px 80px'
                                            }}></div>

                                            {/* Horizontal Lines across the band */}
                                            <div className="w-full absolute top-[15%] h-px bg-[#d4af37] opacity-60"></div>
                                            <div className="w-full absolute bottom-[15%] h-px bg-[#d4af37] opacity-60"></div>
                                        </div>

                                        {/* Lanterns - Right Side */}
                                        <div className="absolute top-0 right-[8%] w-[12%] h-[45%] z-20 flex flex-col items-center">
                                            {/* Chains */}
                                            <div className="w-[1px] h-[30%] border-l-2 border-dotted border-[#d4af37]"></div>
                                            {/* Star above lantern */}
                                            <div className="w-8 h-8 mb-2 relative flex items-center justify-center">
                                                <svg viewBox="0 0 24 24" fill="#a7d5e4" stroke="#d4af37" strokeWidth="2" className="w-full h-full transform transition-transform">
                                                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                                </svg>
                                            </div>
                                            {/* Lantern */}
                                            <div className="w-full h-[40%] text-[#a7d5e4] drop-shadow-[0_5px_15px_rgba(212,175,55,0.4)] relative">
                                                <svg viewBox="0 0 24 40" fill="currentColor" stroke="#d4af37" strokeWidth="1.5">
                                                    <path d="M12 2 L16 8 L18 20 L16 32 L12 38 L8 32 L6 20 L8 8 Z" fillOpacity="0.8" />
                                                    <path d="M12 2 L12 38" strokeDasharray="1 2" />
                                                    <path d="M8 8 L16 8 M6 20 L18 20 M8 32 L16 32" stroke="#d4af37" />
                                                </svg>
                                            </div>
                                        </div>

                                        <div className="absolute top-0 right-[4%] w-[6%] h-[25%] z-10 flex flex-col items-center">
                                            <div className="w-[1px] h-[70%] border-l-2 border-dotted border-[#d4af37]"></div>
                                            <div className="w-[80%] aspect-square text-[#d4af37]">
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                                </svg>
                                            </div>
                                        </div>

                                        <div className="absolute top-0 right-[20%] w-[6%] h-[35%] z-10 flex flex-col items-center">
                                            <div className="w-[1px] h-[60%] border-l-2 border-dotted border-[#d4af37]"></div>
                                            <div className="w-[80%] aspect-square text-[#d4af37]">
                                                <svg viewBox="0 0 24 24" fill="#a7d5e4" stroke="#d4af37" strokeWidth="2">
                                                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                                </svg>
                                            </div>
                                        </div>

                                        {/* Lanterns - Left Side */}
                                        <div className="absolute top-0 left-[10%] w-[10%] h-[40%] z-20 flex flex-col items-center">
                                            {/* Chains */}
                                            <div className="w-[1px] h-[40%] border-l-2 border-dotted border-[#d4af37]"></div>
                                            {/* Lantern */}
                                            <div className="w-full h-[50%] text-[#a7d5e4] drop-shadow-[0_5px_15px_rgba(212,175,55,0.4)] relative">
                                                <svg viewBox="0 0 24 40" fill="currentColor" stroke="#d4af37" strokeWidth="1.5">
                                                    <path d="M12 2 L16 8 L18 20 L16 32 L12 38 L8 32 L6 20 L8 8 Z" fillOpacity="0.8" />
                                                    <path d="M12 2 L12 38" strokeDasharray="1 2" />
                                                    <path d="M8 8 L16 8 M6 20 L18 20 M8 32 L16 32" stroke="#d4af37" />
                                                </svg>
                                            </div>
                                        </div>

                                        <div className="absolute top-0 left-[20%] w-[8%] h-[20%] z-10 flex flex-col items-center">
                                            <div className="w-[1px] h-[50%] border-l-2 border-dotted border-[#d4af37]"></div>
                                            <div className="w-[90%] aspect-square text-[#d4af37]">
                                                <svg viewBox="0 0 24 24" fill="#a7d5e4" stroke="#d4af37" strokeWidth="2">
                                                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                                </svg>
                                            </div>
                                        </div>

                                        {/* Central Circle Image */}
                                        <div className="absolute top-[36%] left-[50%] w-[42%] aspect-square -translate-x-1/2 -translate-y-1/2 bg-white rounded-full z-30 shadow-[0_15px_35px_rgba(0,0,0,0.15)] p-2">
                                            <div className="w-full h-full rounded-full overflow-hidden bg-slate-200">
                                                {userImage ? (
                                                    <img src={userImage} alt="User" className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-slate-400 bg-slate-100 flex-col gap-2">
                                                        <Camera size={32} opacity={0.5} />
                                                        <span className="text-xs uppercase tracking-widest opacity-60">Upload Photo</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Text Bottom */}
                                        <div className="absolute bottom-[8%] left-0 w-full flex flex-col items-center text-center z-40 px-12">
                                            <div className="mb-0 flex flex-col items-center -space-y-4">
                                                <h2 className="text-[4rem] font-serif italic text-[#c34e40]" style={{ fontFamily: "Georgia, serif" }}>
                                                    Eid
                                                </h2>
                                                <h1 className="text-5xl font-serif uppercase text-[#3c3029] tracking-widest font-bold">
                                                    MUBARAK
                                                </h1>
                                            </div>

                                            {/* Divider Graphic */}
                                            <div className="flex items-center gap-1 my-4 w-full max-w-[60%] justify-center">
                                                <div className="h-[1px] bg-[#c34e40] w-[30%] opacity-50"></div>
                                                <div className="w-2 h-2 bg-[#d4af37] transform rotate-45"></div>
                                                <div className="text-[#c34e40] mb-1 font-bold">~</div>
                                                <div className="w-2 h-2 bg-[#d4af37] transform rotate-45"></div>
                                                <div className="h-[1px] bg-[#c34e40] w-[30%] opacity-50"></div>
                                            </div>

                                            <p className="text-[#555] text-[15px] font-medium max-w-[80%] mx-auto whitespace-pre-line leading-relaxed pb-3">
                                                {message || 'Taqabbalallahu minna wa minkum,\nshiyamana wa shiyamakum'}
                                            </p>

                                            <p className="text-[#888] text-xs font-semibold mt-2">
                                                {handle || '@reallygreatsite'}
                                            </p>
                                        </div>
                                    </>
                                )}

                                {activeTemplate === 3 && (
                                    <>
                                        {/* Background base */}
                                        <div className="absolute inset-0 bg-[#7c5625] overflow-hidden z-0">
                                            {/* Top Right Geometric Pattern */}
                                            <div className="absolute top-0 right-0 w-[55%] h-[55%] border-b-[6px] border-[#ecd28f] rounded-bl-[100%] overflow-hidden z-0">
                                                <div className="absolute inset-0 opacity-20" style={{
                                                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l4.5 13.5L48 4.5l-9 12 13.5-4.5-4.5 13.5h12l-12 9 13.5 4.5-13.5-4.5L48 55.5l-9-12-4.5 13.5L30 60l-4.5-13.5-9 12-4.5-13.5 13.5 4.5-12-9h12L4.5 46.5l13.5 4.5L9 55.5l13.5-4.5-9 12 4.5-13.5L30 60zm0-15l-4.5-4.5 4.5-4.5 4.5 4.5-4.5 4.5z' fill='%23ecd28f' fill-rule='evenodd'/%3E%3C/svg%3E")`,
                                                    backgroundSize: '80px 80px',
                                                }}></div>
                                                <div className="absolute inset-0 border-l-[6px] border-[#ecd28f] rounded-bl-[100%] z-10 w-[120%] h-[120%]"></div>
                                            </div>

                                            {/* Double arch effect */}
                                            <div className="absolute top-[-5%] right-[-5%] w-[65%] h-[65%] border-[3px] border-[#ecd28f] opacity-20 rounded-bl-[100%] z-0 pointer-events-none"></div>

                                            {/* Top Left Hanging Lanterns */}
                                            <div className="absolute top-0 left-[5%] w-[40%] h-[35%] z-10 pointer-events-none">
                                                {/* Leftmost lantern */}
                                                <div className="absolute top-0 left-[10%] w-[1px] h-[30%] border-l border-dashed border-[#ecd28f] opacity-50"></div>
                                                <div className="absolute top-[30%] left-[10%] -translate-x-1/2 text-[#ecd28f] opacity-80 drop-shadow-[0_2px_5px_rgba(236,210,143,0.3)]">
                                                    <svg width="24" height="36" viewBox="0 0 24 36" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                        <path d="M12 2 L14 8 L18 12 L14 16 L12 24 L10 16 L6 12 L10 8 Z M10 12 L14 12 M8 8 L16 8 M8 16 L16 16" />
                                                    </svg>
                                                </div>

                                                {/* Second from left */}
                                                <div className="absolute top-0 left-[35%] w-[1px] h-[60%] border-l border-dashed border-[#ecd28f] opacity-50"></div>
                                                <div className="absolute top-[60%] left-[35%] -translate-x-1/2 text-[#ecd28f] opacity-80 drop-shadow-[0_2px_5px_rgba(236,210,143,0.3)]">
                                                    <svg width="32" height="48" viewBox="0 0 24 36" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                        <path d="M12 2 L16 6 L18 16 L16 26 L12 32 L8 26 L6 16 L8 6 Z M8 16 L16 16 M6 6 L18 6" />
                                                        <circle cx="12" cy="16" r="2" fill="currentColor" />
                                                    </svg>
                                                </div>

                                                {/* Third from left (Star-ish) */}
                                                <div className="absolute top-0 left-[65%] w-[1px] h-[25%] border-l border-dashed border-[#ecd28f] opacity-50"></div>
                                                <div className="absolute top-[25%] left-[65%] -translate-x-1/2 text-[#ecd28f] opacity-80 drop-shadow-[0_2px_5px_rgba(236,210,143,0.3)]">
                                                    <svg width="20" height="30" viewBox="0 0 24 36" fill="currentColor">
                                                        <polygon points="12,0 15,10 24,12 16,18 18,28 12,22 6,28 8,18 0,12 9,10" />
                                                    </svg>
                                                </div>

                                                {/* Rightmost hanging decor */}
                                                <div className="absolute top-0 left-[90%] w-[1px] h-[45%] border-l border-dashed border-[#ecd28f] opacity-50"></div>
                                                <div className="absolute top-[45%] left-[90%] -translate-x-1/2 text-[#ecd28f] opacity-80 drop-shadow-[0_2px_5px_rgba(236,210,143,0.3)]">
                                                    <svg width="26" height="38" viewBox="0 0 24 36" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                        <path d="M12 2 L15 8 L18 18 L15 28 L12 34 L9 28 L6 18 L9 8 Z M9 18 L15 18 M6 8 L18 8 M6 28 L18 28" />
                                                    </svg>
                                                </div>
                                            </div>

                                            {/* Big Moon Right Side */}
                                            <div className="absolute top-[18%] right-[10%] w-[25%] aspect-square z-10 flex items-center justify-center">
                                                {/* Cresent shape made via shadow */}
                                                <div className="w-[85%] h-[85%] rounded-full bg-transparent shadow-[-20px_10px_0_0_#ffefb5] transform rotate-[10deg]"></div>

                                                {/* Little stars/lanterns inside moon area */}
                                                <div className="absolute top-[25%] left-[30%] w-[1px] h-[25%] border-l border-[#ecd28f] opacity-60"></div>
                                                <div className="absolute top-[50%] left-[30%] -translate-x-1/2 w-3 h-5 text-[#ecd28f]">
                                                    <svg viewBox="0 0 24 36" fill="currentColor" opacity="0.9">
                                                        <path d="M12 2 L16 6 L18 16 L16 26 L12 32 L8 26 L6 16 L8 6 Z" />
                                                    </svg>
                                                </div>

                                                <div className="absolute top-[15%] left-[50%] w-[1px] h-[35%] border-l border-[#ecd28f] opacity-60"></div>
                                                <div className="absolute top-[50%] left-[50%] -translate-x-1/2 w-4 h-6 text-[#ecd28f]">
                                                    <svg viewBox="0 0 24 36" fill="currentColor" opacity="0.9">
                                                        <path d="M12 2 L16 6 L18 16 L16 26 L12 32 L8 26 L6 16 L8 6 Z" />
                                                    </svg>
                                                </div>

                                                {/* Tiny stars */}
                                                <Star className="text-white absolute top-[25%] left-[60%] w-2 h-2 fill-white opacity-80" />
                                                <Star className="text-white absolute top-[40%] left-[20%] w-1.5 h-1.5 fill-white opacity-60" />
                                            </div>

                                            {/* Typography: Eid Mubarak */}
                                            <div className="absolute top-[16%] left-[8%] z-20 flex flex-col drop-shadow-[0_4px_10px_rgba(0,0,0,0.2)]">
                                                <h2 className="text-[5.5rem] font-bold text-[#f2e2a5] leading-[0.8] tracking-wider" style={{ fontFamily: '"Great Vibes", "Brush Script MT", cursive' }}>
                                                    Eid
                                                </h2>
                                                <h1 className="text-[6.5rem] font-bold text-[#f2e2a5] leading-[0.9] tracking-tight ml-2 transform -rotate-2" style={{ fontFamily: '"Great Vibes", "Brush Script MT", cursive' }}>
                                                    Mubarak
                                                </h1>
                                            </div>

                                            {/* The Image inside the arched frame */}
                                            <div className="absolute bottom-[-5%] left-[-2%] w-[60%] h-[60%] z-20 overflow-hidden border-t-[6px] border-[#fbf9f4] border-r-[6px] rounded-tr-full shadow-[10px_-10px_30px_rgba(0,0,0,0.25)] bg-white">
                                                {userImage ? (
                                                    <img src={userImage} alt="User Upload" className="w-full h-full object-cover transform scale-[1.05]" />
                                                ) : (
                                                    <div className="w-full h-full flex flex-col items-center justify-center text-[#f5eba8]/60 bg-[#6d4b20]">
                                                        <Camera size={40} opacity={0.5} className="mb-2" />
                                                        <span className="text-sm uppercase tracking-widest font-bold">Upload Photo</span>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Right Side Content Block */}
                                            <div className="absolute top-[46%] right-[5%] w-[38%] flex flex-col items-center justify-start z-30 pt-2 pb-6 px-4">
                                                {/* Yellow Badge */}
                                                <div className="bg-[#e4d693] text-[#553b15] px-8 py-2.5 rounded-[2rem] font-black text-3xl tracking-widest relative mb-8 shadow-md">
                                                    {year}
                                                    {/* Decorative inward curves by masking */}
                                                    <div className="absolute top-1/2 left-[-12px] -translate-y-1/2 w-6 h-8 bg-[#7c5625] rounded-r-full"></div>
                                                    <div className="absolute top-1/2 right-[-12px] -translate-y-1/2 w-6 h-8 bg-[#7c5625] rounded-l-full"></div>
                                                </div>

                                                <p className="text-[#f1ecc2] text-[14px] leading-relaxed font-serif text-justify w-[95%] whitespace-pre-line drop-shadow-md">
                                                    {message}
                                                </p>

                                                <p className="text-[#f1ecc2] mt-8 text-sm tracking-wide font-medium">
                                                    {handle}
                                                </p>
                                            </div>

                                            {/* Bottom Left Mosque Silhouettes */}
                                            <div className="absolute bottom-[3%] left-[-2%] w-[45%] h-[40%] z-30 text-[#fcf9ed] flex items-end drop-shadow-[5px_-5px_10px_rgba(0,0,0,0.15)] pointer-events-none">
                                                {/* Main Dome */}
                                                <div className="w-[50%] h-[75%] rounded-t-full bg-current relative flex justify-center items-end ml-[5%]">
                                                    <div className="absolute top-[-15%] w-[4px] h-[20%] bg-current"></div>
                                                </div>
                                            </div>

                                            {/* Bottom Right Mosque Silhouettes */}
                                            <div className="absolute bottom-[-10%] right-[3%] w-[15%] h-[60%] z-40 text-[#fcf9ed] flex flex-col items-center drop-shadow-[-5px_-5px_10px_rgba(0,0,0,0.15)] pointer-events-none">
                                                {/* Tall Minaret */}
                                                <div className="w-[8%] h-[5%] bg-current rounded-full mb-1"></div>
                                                <div className="w-[4%] h-[10%] bg-current"></div>
                                                <div className="w-[50%] h-[12%] bg-current rounded-t-[100%] relative flex justify-center">
                                                    <div className="absolute -left-[10%] bottom-0 w-[120%] h-[20%] bg-[#fcf9ed] rounded-full"></div>
                                                </div>
                                                <div className="w-[25%] h-[15%] bg-current"></div>
                                                <div className="w-[45%] h-[10%] bg-current rounded-t-[100%] relative flex justify-center">
                                                    <div className="absolute -left-[10%] bottom-0 w-[120%] h-[20%] bg-[#fcf9ed] rounded-full"></div>
                                                </div>
                                                <div className="w-[30%] h-[60%] bg-current"></div>

                                                {/* Base */}
                                                <div className="w-full h-[20%] bg-current rounded-t-2xl z-10"></div>
                                            </div>

                                            {/* Sand Dunes Foreground */}
                                            <div className="absolute bottom-[-15%] left-[-10%] w-[120%] h-[35%] z-40 text-[#d8b066] drop-shadow-[0_-5px_15px_rgba(0,0,0,0.2)] pointer-events-none">
                                                <svg viewBox="0 0 1000 300" preserveAspectRatio="none" fill="currentColor" className="w-full h-full">
                                                    <path d="M0,150 Q200,50 400,150 T800,100 T1000,150 L1000,300 L0,300 Z" />
                                                </svg>
                                            </div>
                                            <div className="absolute bottom-[-10%] left-[-10%] w-[120%] h-[30%] z-50 text-[#c79c53] drop-shadow-[0_-5px_10px_rgba(0,0,0,0.3)] pointer-events-none">
                                                <svg viewBox="0 0 1000 300" preserveAspectRatio="none" fill="currentColor" className="w-full h-full opacity-90">
                                                    <path d="M0,200 Q200,300 500,150 T1000,200 L1000,300 L0,300 Z" />
                                                </svg>
                                            </div>
                                            <div className="absolute bottom-[2%] left-[-10%] w-[120%] h-[20%] z-40 text-[#b3853d] drop-shadow-[0_-5px_10px_rgba(0,0,0,0.3)] pointer-events-none">
                                                <svg viewBox="0 0 1000 300" preserveAspectRatio="none" fill="currentColor" className="w-full h-full opacity-60">
                                                    <path d="M0,250 Q100,50 400,200 T1000,250 L1000,300 L0,300 Z" />
                                                </svg>
                                            </div>

                                        </div>
                                    </>
                                )}

                                {activeTemplate === 4 && (
                                    <>
                                        {/* Background */}
                                        <div className="absolute inset-0 bg-[#35312f] z-0 overflow-hidden">
                                            {/* Yellow curve bottom */}
                                            <div className="absolute bottom-[-10%] left-0 w-[120%] h-[35%] bg-[#ecb923] rounded-t-[100%] rounded-tr-none z-0 transform -rotate-3 overflow-hidden">
                                                {/* Dots on yellow */}
                                                <div className="absolute inset-0 opacity-10" style={{
                                                    backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
                                                    backgroundSize: '10px 10px'
                                                }}></div>
                                            </div>

                                            {/* Hanging lanterns top */}
                                            <div className="absolute top-0 right-[5%] w-[60%] h-[20%] flex justify-between px-4 opacity-80 z-10 pointer-events-none">
                                                {[...Array(6)].map((_, i) => (
                                                    <div key={i} className="flex flex-col items-center">
                                                        <div className="w-[1px] h-12 bg-[#ecb923] border-l border-dashed border-[#ecb923]"></div>
                                                        <Star size={10} fill="#ecb923" className="text-[#ecb923] mb-1" />
                                                        <div className="w-5 h-8 border border-[#ecb923] rounded-sm text-[#ecb923] relative flex justify-center items-center">
                                                            <div className="w-2 h-4 bg-[#ecb923] opacity-60"></div>
                                                            <div className="absolute -top-1 w-2 h-1 bg-[#ecb923]"></div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Photo on the Left (Circle with white border) */}
                                            <div className="absolute top-[28%] left-[-5%] w-[55%] shadow-[-10px_0_30px_rgba(0,0,0,0.5)] z-20">
                                                <div className="w-full aspect-square bg-[#35312f] border-[8px] border-[#fdfcf8] rounded-full overflow-hidden flex items-center justify-center relative">
                                                    {userImage ? (
                                                        <img src={userImage} alt="User Upload" className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="text-center p-4">
                                                            <Camera size={48} className="text-[#ecb923]/50 mx-auto mb-2" />
                                                            <span className="text-[#ecb923] font-bold text-sm uppercase">Upload Photo</span>
                                                        </div>
                                                    )}
                                                </div>
                                                {/* Text overlapping the image circle */}
                                                <div className="absolute bottom-[5%] right-[-5%] bg-[#FDF9EA] px-6 py-3 rounded-[2rem] rounded-bl-none shadow-[0_5px_15px_rgba(0,0,0,0.3)] min-w-[60%] max-w-[110%] text-center">
                                                    <h3 className="text-[#35312f] font-bold text-lg leading-tight font-serif whitespace-pre-wrap">
                                                        {title}
                                                    </h3>
                                                </div>
                                            </div>

                                            {/* Main Text Content on Right */}
                                            <div className="absolute top-[22%] right-[5%] w-[45%] z-30 flex flex-col items-end text-right">
                                                <p className="text-white text-sm tracking-widest font-light mb-3">
                                                    {handle !== "@reallygreatsite" ? handle : "Minal Aidin Wal Faidzin"}
                                                </p>

                                                <h2 className="text-white font-black text-3xl uppercase tracking-wider mb-2" style={{ textShadow: "1px 1px 0 #35312f, -1px -1px 0 #35312f, 1px -1px 0 #35312f, -1px 1px 0 #35312f" }}>
                                                    Selamat Hari Raya
                                                </h2>

                                                <h1 className="text-[#ecb923] font-black text-[4.5rem] leading-[0.9] tracking-tighter uppercase mb-4 drop-shadow-[0_5px_5px_rgba(0,0,0,0.5)]" style={{ fontFamily: "Impact, sans-serif" }}>
                                                    Idul Fitri<br />
                                                    <span className="text-white text-[3rem] tracking-widest block mt-2">{year || '1444 H'}</span>
                                                </h1>
                                            </div>

                                            {/* Mosque Silhouettes */}
                                            <div className="absolute bottom-[20%] right-[5%] w-[60%] h-[30%] z-20 pointer-events-none flex items-end justify-end opacity-80 mix-blend-color-burn">
                                                <div className="w-full h-full text-[#c18f15] drop-shadow-[2px_2px_0_rgba(255,255,255,0.1)]">
                                                    <svg viewBox="0 0 200 100" preserveAspectRatio="none" className="w-full h-full fill-current">
                                                        <path d="M0,100 L200,100 L200,80 Q195,80 195,75 L195,60 Q190,60 190,55 L190,40 Q188,40 188,38 L188,20 Q185,20 185,15 L185,10 Q180,10 180,0 Q180,10 175,10 L175,15 Q175,20 172,20 L172,38 Q172,40 170,40 L170,55 Q170,60 165,60 L165,75 Q165,80 160,80 L160,85 Q150,85 140,85 L140,75 Q135,75 130,80 L125,80 Q120,70 115,75 L110,75 Q105,60 100,50 Q95,60 90,75 L85,75 L85,85 Q80,85 75,85 L75,75 Q70,75 65,80 L60,80 L60,90 L0,90 Z M190,65 A 5 5 0 0 1 180 65 L190,65 M170,65 A 5 5 0 0 1 160 65 L170,65" />
                                                        {/* Dome */}
                                                        <circle cx="95" cy="80" r="15" />
                                                        <circle cx="50" cy="85" r="10" />
                                                        <circle cx="140" cy="88" r="8" />
                                                    </svg>
                                                </div>
                                            </div>

                                            {/* Bottom textual message */}
                                            <div className="absolute bottom-[6%] right-[5%] z-30 w-[85%] flex justify-end">
                                                <p className="text-[#35312f] text-2xl font-bold tracking-wide text-right" style={{ fontFamily: '"Great Vibes", "Brush Script MT", cursive', textShadow: "0 1px 2px rgba(255,255,255,0.5)" }}>
                                                    {message || 'Mohon Maaf Lahir dan Batin'}
                                                </p>
                                            </div>
                                        </div>
                                    </>
                                )}

                                {activeTemplate === 5 && (
                                    <>
                                        {/* Background */}
                                        <div className="absolute inset-0 bg-[#f8f9fa] z-0 overflow-hidden">
                                            {/* Background Subtle Pattern */}
                                            <div className="absolute inset-0 opacity-[0.03]" style={{
                                                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0l2 8 8 2-8 2-2 8-2-8-8-2 8-2z' fill='%23064e3b' fill-rule='evenodd'/%3E%3C/svg%3E")`,
                                                backgroundSize: '30px 30px'
                                            }}></div>

                                            {/* Top Emerald Green Area (Arch Shape) */}
                                            <div className="absolute top-[-5%] left-0 w-full h-[50%] bg-[#085a49] z-10 flex flex-col justify-end">
                                                {/* Yellow borders to create the arch */}
                                                <div className="absolute bottom-[-2px] left-0 w-[20%] h-[30%] bg-transparent border-t-[8px] border-r-[8px] border-[#daaa24] rounded-tr-[3rem]"></div>
                                                <div className="absolute bottom-[-2px] right-0 w-[20%] h-[30%] bg-transparent border-t-[8px] border-l-[8px] border-[#daaa24] rounded-tl-[3rem]"></div>

                                                <div className="absolute bottom-[-2px] left-[20%] w-[60%] h-[60%] bg-[#f8f9fa] border-t-[8px] border-x-[8px] border-[#daaa24] rounded-t-[5rem] flex items-center justify-center">

                                                </div>
                                            </div>

                                            {/* Mandala / Star graphics on sides */}
                                            <div className="absolute top-[30%] left-[-8%] w-[22%] aspect-square bg-[#085a49] border-[6px] border-[#daaa24] rounded-full z-20 flex items-center justify-center shadow-lg">
                                                <Star className="text-[#daaa24] w-1/2 h-1/2" />
                                                <div className="absolute inset-2 border-2 border-[#daaa24] opacity-50 rounded-full"></div>
                                            </div>
                                            <div className="absolute top-[30%] right-[-8%] w-[22%] aspect-square bg-[#085a49] border-[6px] border-[#daaa24] rounded-full z-20 flex items-center justify-center shadow-lg">
                                                <Star className="text-[#daaa24] w-1/2 h-1/2" />
                                                <div className="absolute inset-2 border-2 border-[#daaa24] opacity-50 rounded-full"></div>
                                            </div>

                                            {/* Green Leaves scattered */}
                                            <div className="absolute top-[50%] left-[8%] w-10 h-10 text-[#4ade80] z-20 transform -rotate-45 drop-shadow-md">
                                                <svg viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M21 3C16.5 3 12 6.5 12 11C12 6.5 7.5 3 3 3C3 7.5 6.5 12 11 12C6.5 12 3 16.5 3 21C7.5 21 12 17.5 12 13C12 17.5 16.5 21 21 21C21 16.5 17.5 12 13 12C17.5 12 21 7.5 21 3Z" />
                                                </svg>
                                            </div>
                                            <div className="absolute top-[55%] right-[10%] w-12 h-12 text-[#4ade80] z-20 transform rotate-12 drop-shadow-md">
                                                <svg viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M21 3C16.5 3 12 6.5 12 11C12 6.5 7.5 3 3 3C3 7.5 6.5 12 11 12C6.5 12 3 16.5 3 21C7.5 21 12 17.5 12 13C12 17.5 16.5 21 21 21C21 16.5 17.5 12 13 12C17.5 12 21 7.5 21 3Z" />
                                                </svg>
                                            </div>
                                            <div className="absolute bottom-[20%] right-[3%] w-8 h-8 text-[#4ade80] z-30 transform -rotate-12 drop-shadow-md">
                                                <svg viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M21 3C16.5 3 12 6.5 12 11C12 6.5 7.5 3 3 3C3 7.5 6.5 12 11 12C6.5 12 3 16.5 3 21C7.5 21 12 17.5 12 13C12 17.5 16.5 21 21 21C21 16.5 17.5 12 13 12C17.5 12 21 7.5 21 3Z" />
                                                </svg>
                                            </div>

                                            {/* Typography Group inside the central white area */}
                                            <div className="absolute top-[18%] left-0 w-full z-30 flex flex-col items-center px-4">
                                                <h2 className="text-[#085a49] font-bold text-2xl tracking-wide mb-2 text-center">
                                                    {title || "Selamat Hari Raya"}
                                                </h2>

                                                <h1 className="text-[#daaa24] font-black text-6xl mb-4 italic tracking-tight text-center drop-shadow-sm" style={{ fontFamily: "Impact, sans-serif", WebkitTextStroke: "1px #085a49" }}>
                                                    Idul Fitri <span className="font-sans font-bold whitespace-nowrap">{year || "1447 H"}</span>
                                                </h1>

                                                <h3 className="text-[#085a49] font-extrabold text-sm tracking-tight mb-2 uppercase text-center max-w-[85%] leading-relaxed">
                                                    {message || "Mohon Maaf Lahir dan Batin"}
                                                </h3>

                                                <p className="text-[#085a49]/60 text-xs font-semibold text-center">
                                                    {handle}
                                                </p>
                                            </div>

                                            {/* Faded Mosque Background Architecture */}
                                            <div className="absolute bottom-[10%] left-0 w-full h-[40%] z-10 pointer-events-none opacity-30 flex items-end justify-center mix-blend-multiply">
                                                <div className="w-full h-full" style={{
                                                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,100 L200,100 L200,50 Q180,50 170,30 Q160,50 140,50 L140,60 L120,60 L120,40 Q100,20 80,40 L80,60 L60,60 L60,50 Q40,50 30,30 Q20,50 0,50 Z' fill='%2364748b'/%3E%3C/svg%3E")`,
                                                    backgroundPosition: 'bottom center',
                                                    backgroundRepeat: 'no-repeat',
                                                    backgroundSize: '100% 100%'
                                                }}></div>
                                            </div>

                                            {/* Mist / Fog Effect using gradient */}
                                            <div className="absolute bottom-0 left-0 w-full h-[30%] bg-gradient-to-t from-white via-white/80 to-transparent z-20 pointer-events-none"></div>

                                            {/* The Uploaded Image of People */}
                                            <div className="absolute bottom-[2%] left-[10%] w-[80%] h-[50%] z-30 flex items-end justify-center">
                                                {userImage ? (
                                                    <div className="w-[85%] h-[95%] relative group cursor-pointer rounded-t-[50%] border-4 border-white shadow-[0_10px_30px_rgba(0,0,0,0.1)] overflow-hidden" onClick={() => fileInputRef.current?.click()}>
                                                        <div className="absolute inset-0 z-10 bg-gradient-to-t from-white/30 to-transparent pointer-events-none"></div>
                                                        <img src={userImage} alt="Family Upload" className="w-full h-full object-cover object-top" />
                                                    </div>
                                                ) : (
                                                    <div className="w-[85%] h-[95%] bg-[#e2e8f0] rounded-t-[50%] border-4 border-white shadow-xl flex flex-col items-center justify-center relative cursor-pointer overflow-hidden pb-4" onClick={() => fileInputRef.current?.click()}>
                                                        <Camera size={48} className="text-[#94a3b8] mb-2" />
                                                        <span className="text-[#64748b] font-bold text-xs uppercase tracking-widest text-center px-4">Upload Family Photo</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="mt-8 bg-white/5 border border-white/5 p-4 rounded-2xl flex justify-center items-center gap-2">
                            <Sparkles className="text-amber-500" size={16} />
                            <p className="text-center text-slate-400 text-xs font-medium">
                                Perfect for sharing high-quality wishes with your family and friend circle!
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
