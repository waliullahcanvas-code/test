'use client';

import { useRef, useState, useCallback, ChangeEvent, useEffect, Suspense } from 'react';
import download from 'downloadjs';
import {
    Download, Upload, User, ChevronLeft, ChevronRight,
    Sparkles, Search, X, Palette, PenLine, ImagePlus,
    ArrowLeft, Check
} from 'lucide-react';
import { templates, Template } from '@/data/templates';
import CardCanvas from '@/components/CardCanvas';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

/* ─── Category list ─── */
const CATEGORIES = ['All', ...Array.from(new Set(templates.map(t => t.category)))];

function EditorContent() {
    const searchParams = useSearchParams();
    const templateId = searchParams.get('template');

    const cardRef = useRef<HTMLDivElement>(null);
    const fileRef = useRef<HTMLInputElement>(null);

    const [selected, setSelected] = useState<Template>(templates[0]);
    const [userName, setUserName] = useState('');
    const [cardTitle, setCardTitle] = useState('Eid Mubarak');
    const [userBio, setUserBio] = useState('');
    const [userImage, setUserImage] = useState<string | null>(null);
    const [category, setCategory] = useState('All');
    const [search, setSearch] = useState('');
    const [downloading, setDownloading] = useState(false);
    const [activeTab, setActiveTab] = useState<'templates' | 'edit' | null>('edit');
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [editOpen, setEditOpen] = useState(true);

    // Set initial template from URL if present
    useEffect(() => {
        if (templateId) {
            const t = templates.find(tpl => tpl.id === parseInt(templateId));
            if (t) setSelected(t);
        }
    }, [templateId]);

    // Lock body scroll for editor
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

    /* ── filtered templates ── */
    const filtered = templates.filter(t => {
        const matchCat = category === 'All' || t.category === category;
        const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) ||
            t.category.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
    });

    /* ── image upload ── */
    const handleImage = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) setUserImage(URL.createObjectURL(file));
    }, []);

    /* ── download ── */
    const handleDownload = useCallback(async () => {
        if (!cardRef.current || downloading) return;
        setDownloading(true);

        try {
            // @ts-ignore - reaching into the component's exposed methods
            const dataUrl = cardRef.current.getCanvasData?.();

            if (!dataUrl) {
                throw new Error('Canvas not ready or invalid.');
            }

            download(dataUrl, `design-${selected.id}.png`, 'image/png');
        } catch (err: any) {
            console.error('Download error:', err);
            const errMsg = err?.message || 'Unknown capture error';
            alert(`ডাউনলোড করা যাচ্ছে না: ${errMsg}`);
        } finally {
            setDownloading(false);
        }
    }, [selected, downloading]);

    return (
        <div className="app-shell">
            {/* ══════════════════════ TOP NAV ══════════════════════ */}
            <header className="topnav">
                <div className="nav-brand-container">
                    <Link href="/" className="btn-back-home">
                        <ArrowLeft size={18} />
                    </Link>
                    <div className="nav-brand">
                        <Sparkles size={20} className="brand-icon" />
                        <span>CardMaker AI</span>
                    </div>
                </div>

                <div className="nav-actions">
                    <button
                        className={`btn-nav-toggle-icon hidden lg:flex ${editOpen ? 'active' : ''}`}
                        onClick={() => setEditOpen(!editOpen)}
                        title="Toggle Customization"
                    >
                        <PenLine size={18} />
                    </button>
                    <button className="btn-download" onClick={handleDownload} disabled={downloading}>
                        <Download size={16} />
                        <span>{downloading ? 'Saving…' : 'Download PNG'}</span>
                    </button>
                </div>
            </header>

            {/* ══════════════════════ BODY ══════════════════════ */}
            <div className="body-grid">

                {/* ══════ RE-OPEN BUTTON ══════ */}
                {!sidebarOpen && (
                    <button
                        className="btn-sidebar-reopen"
                        onClick={() => setSidebarOpen(true)}
                        title="Open Templates"
                    >
                        <ChevronRight size={20} />
                    </button>
                )}

                {/* ══════ SIDEBAR (Templates) ══════ */}
                <aside className={`sidebar ${sidebarOpen ? '' : 'sidebar-closed'}`}>
                    <div className="sidebar-header">
                        <Palette size={15} />
                        <span>Templates</span>
                        <span className="tpl-count">{filtered.length}</span>
                        <button className="btn-sidebar-toggle" onClick={() => setSidebarOpen(v => !v)}>
                            {sidebarOpen ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}
                        </button>
                    </div>

                    <div className="search-wrap">
                        <Search size={13} className="search-icon" />
                        <input
                            className="search-input"
                            placeholder="Search templates..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                        {search && <button onClick={() => setSearch('')}><X size={12} /></button>}
                    </div>

                    <div className="cat-pills">
                        {CATEGORIES.map(c => (
                            <button
                                key={c}
                                className={`cat-pill ${category === c ? 'active' : ''}`}
                                onClick={() => setCategory(c)}
                            >{c}</button>
                        ))}
                    </div>

                    <div className="tpl-grid">
                        {filtered.map(t => (
                            <button
                                key={t.id}
                                className={`tpl-thumb ${selected.id === t.id ? 'selected' : ''}`}
                                onClick={() => setSelected(t)}
                                title={t.name}
                            >
                                <div className="tpl-swatch" style={{ background: t.bg }}>
                                    <span className="tpl-accent-dot" style={{ background: t.accent }} />
                                    <span className="tpl-layout-tag">{t.layout[0].toUpperCase()}</span>
                                </div>
                                <p className="tpl-label">{t.id}. {t.category}</p>
                            </button>
                        ))}
                    </div>
                </aside>

                {/* ══════ CANVAS CENTER ══════ */}
                <main className="canvas-area" onClick={() => setActiveTab(null)}>
                    <div className="canvas-wrap" onClick={(e) => e.stopPropagation()}>
                        <CardCanvas
                            ref={cardRef}
                            template={selected}
                            userName={userName}
                            userBio={userBio}
                            userImage={userImage}
                            cardTitle={cardTitle}
                        />
                    </div>
                </main>

                {/* ══════ EDIT PANEL ══════ */}
                <aside className={`edit-panel ${editOpen ? '' : 'edit-closed'}`}>
                    <div className="panel-header-clean">
                        <button className="btn-edit-close-round" onClick={() => setEditOpen(false)} title="Close Panel">
                            <X size={18} />
                        </button>
                    </div>

                    <label className="field-label">Card Title</label>
                    <input
                        className="field-input"
                        placeholder="e.g. Eid Mubarak"
                        value={cardTitle}
                        onChange={e => setCardTitle(e.target.value)}
                    />

                    <label className="field-label">Your Name</label>
                    <input
                        className="field-input"
                        placeholder="e.g. Ahmed Al-Rashid"
                        value={userName}
                        onChange={e => setUserName(e.target.value)}
                    />

                    <label className="field-label">Message / Bio</label>
                    <textarea
                        className="field-input field-textarea"
                        placeholder="Your message here..."
                        rows={4}
                        value={userBio}
                        onChange={e => setUserBio(e.target.value)}
                    />

                    <label className="field-label">Profile Picture</label>
                    <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImage} />
                    <div className="upload-area" onClick={() => fileRef.current?.click()}>
                        {userImage ? (
                            <>
                                <img src={userImage} alt="" className="upload-preview" />
                                <button className="remove-img" onClick={e => { e.stopPropagation(); setUserImage(null); }}>
                                    <X size={14} />
                                </button>
                            </>
                        ) : (
                            <div className="upload-placeholder">
                                <ImagePlus size={26} className="upload-icon" />
                                <p>Click to upload image</p>
                            </div>
                        )}
                    </div>
                </aside>
            </div>

            {/* ══════════════════════ MOBILE BOTTOM TAB ══════════════════════ */}
            <div className="mobile-tabs" onClick={(e) => e.stopPropagation()}>
                <button
                    className={activeTab === 'edit' ? 'active' : ''}
                    onClick={() => setActiveTab(activeTab === 'edit' ? null : 'edit')}
                >
                    <PenLine size={16} /> Edit
                </button>
                <button
                    className={activeTab === 'templates' ? 'active' : ''}
                    onClick={() => setActiveTab(activeTab === 'templates' ? null : 'templates')}
                >
                    <Palette size={16} /> Templates
                </button>
            </div>

            <div className={`mobile-drawer ${activeTab === 'templates' ? 'show-templates' : activeTab === 'edit' ? 'show-edit' : ''}`}>
                {activeTab === 'edit' ? (
                    <div className="mob-edit-inner">
                        <input className="field-input" placeholder="Card Title" value={cardTitle} onChange={e => setCardTitle(e.target.value)} />
                        <input className="field-input" placeholder="Your Name" value={userName} onChange={e => setUserName(e.target.value)} />
                        <textarea className="field-input field-textarea" placeholder="Your message…" rows={3} value={userBio} onChange={e => setUserBio(e.target.value)} />
                        <button className="upload-btn-mob" onClick={() => fileRef.current?.click()}>
                            <Upload size={14} /> Upload Photo
                        </button>
                        <button className="btn-download-full" style={{ background: '#059669' }} onClick={() => setActiveTab(null)}>
                            <Check size={18} /> <span>OK</span>
                        </button>
                    </div>
                ) : (
                    <div className="mob-tpl-grid">
                        {templates.map(t => (
                            <button key={t.id} className={`tpl-thumb ${selected.id === t.id ? 'selected' : ''}`} onClick={() => { setSelected(t); setActiveTab(null); }}>
                                <div className="tpl-swatch" style={{ background: t.bg }}>
                                    <span className="tpl-accent-dot" style={{ background: t.accent }} />
                                </div>
                                <p className="tpl-label">{t.id}</p>
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <style jsx>{`
        .nav-brand-container {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .btn-back-home {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
          color: white;
          transition: all 0.2s;
        }
        .btn-back-home:hover {
          background: rgba(255,255,255,0.2);
          transform: translateX(-2px);
        }
      `}</style>
        </div>
    );
}

export default function EditorPage() {
    return (
        <Suspense fallback={
            <div className="flex items-center justify-center min-h-screen bg-neutral-900 text-white">
                <div className="flex flex-col items-center gap-4">
                    <Sparkles className="animate-pulse text-indigo-400" size={40} />
                    <p className="text-lg font-medium">Loading Editor...</p>
                </div>
            </div>
        }>
            <EditorContent />
        </Suspense>
    );
}
