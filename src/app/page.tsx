'use client';

import Link from 'next/link';
import {
  Sparkles,
  Palette,
  Zap,
  ShieldCheck,
  Users,
  ArrowRight,
  Heart,
  Smile,
  Gift,
  Calendar,
  Camera
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="landing-shell-root">
      {/* Navbar */}
      <nav className="landing-navbar">
        <div className="nav-brand-group">
          <Sparkles size={28} style={{ color: '#059669' }} />
          <span>CardMaker AI</span>
        </div>

        <div className="nav-links hidden md:flex gap-8 ml-12">
          <Link href="/editor" className="nav-link">Cards</Link>
          <Link href="/social" className="nav-link font-bold text-emerald-600 flex items-center gap-1.5">
            Social Maker <Sparkles size={14} />
          </Link>
        </div>

        <div className="nav-action-right ml-auto">
          <Link href="/editor" className="btn-primary-design">
            Get Started Free <ArrowRight size={18} />
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="landing-hero">
        <div className="hero-content">
          <div className="promo-badge">
            <Sparkles size={14} /> <span>Simple & Fast Card Designer</span>
          </div>
          <h1>Design Stunning Cards in Seconds</h1>
          <p>
            Create professional, personalized greeting cards for any occasion.
            Choose from hundreds of templates, add your own photos, and share with your loved ones instantly.
          </p>
          <div className="hero-cta flex gap-4 flex-wrap">
            <Link href="/eid-special" className="btn-primary-design" style={{ padding: '1rem 3rem', fontSize: '1.2rem' }}>
              Create Your Eid Card Now
            </Link>
            <Link href="/social" className="btn-secondary-design bg-emerald-50 border-emerald-100 text-emerald-700" style={{ padding: '1rem 2rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Camera size={20} /> Social Quote Maker
            </Link>
          </div>
          <div className="social-proof">
            <div className="avatars-group">
              <img src="/avatar1.png" className="avatar-s" alt="User" />
              <img src="/avatar2.png" className="avatar-s" alt="User" />
              <img src="/avatar3.png" className="avatar-s" alt="User" />
            </div>
            <span>Joined by 10,000+ creators</span>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img
            src="/hero.png"
            alt="Card Designer Demo"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
      </section>

      {/* Featured Social Maker Section */}
      <section className="featured-social py-20 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative group">
              <div className="absolute -inset-4 bg-emerald-500/10 blur-2xl rounded-[3rem] opacity-0 group-hover:opacity-100 transition-duration-500"></div>
              <img
                src="/templates/monochrome-portrait.png"
                alt="Social Quote Preview"
                className="rounded-[2.5rem] shadow-2xl relative z-10 border border-white/50 hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute bottom-6 right-6 z-20 bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg text-[10px] font-bold uppercase tracking-widest text-emerald-600 border border-emerald-100">
                New "Monochrome Focus" Template
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <div className="inline-block px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-black uppercase tracking-widest">Featured Update</div>
              <h2 className="text-4xl lg:text-5xl font-black text-slate-900 leading-tight">Master Social Media with Stunning Quote Cards</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Our new <strong>Social Quote Maker</strong> is designed specifically for Instagram, LinkedIn, and Facebook creators. Use our high-contrast, professional layouts to turn your thoughts into viral visuals.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white"><Sparkles size={12} /></div>
                  Premium Monochrome Typography
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white"><Camera size={12} /></div>
                  One-click Portrait Uploads
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white"><Zap size={12} /></div>
                  Instantly Export in High Resolution
                </li>
              </ul>
              <Link href="/social" className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-emerald-500/25 group">
                Try Social Maker Now <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="template-showcase">
        <div className="section-title-wrap">
          <h2 className="section-title-main">Popular Card Templates</h2>
          <p className="section-title-sub">Start with a professional layout for any event</p>
        </div>

        <div className="category-flex-grid">
          <Link href="/editor?category=Eid" className="cat-item-card">
            <div className="cat-icon-wrap"><Heart size={24} /></div>
            <h3>Eid Greetings</h3>
            <p>Celebrate the joy of Eid with beautiful, traditional designs.</p>
          </Link>
          <Link href="/editor" className="cat-item-card">
            <div className="cat-icon-wrap"><Smile size={24} /></div>
            <h3>Birthdays</h3>
            <p>Make someone's day special with a customized cake card.</p>
          </Link>
          <Link href="/editor" className="cat-item-card">
            <div className="cat-icon-wrap"><Gift size={24} /></div>
            <h3>Anniversaries</h3>
            <p>Elegant designs for celebrating your milestones together.</p>
          </Link>
          <Link href="/social" className="cat-item-card relative group border-2 border-emerald-500/20 bg-emerald-50/10">
            <div className="absolute -top-3 -right-3 bg-emerald-500 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-lg ring-4 ring-white">New Pro</div>
            <div className="cat-icon-wrap bg-emerald-500 text-white"><Camera size={24} /></div>
            <h3>Social Quotes</h3>
            <p>Create beautiful motivational quote cards with pro templates.</p>
          </Link>
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust-dark-section">
        <div className="trust-grid-wrap">
          <div className="trust-feature">
            <Zap size={40} className="trust-icon" />
            <h3>Instant Editing</h3>
            <p>No design skills? No problem. Use our tool to create magic.</p>
          </div>
          <div className="trust-feature">
            <ShieldCheck size={40} className="trust-icon" />
            <h3>Safe & Private</h3>
            <p>Your data is yours. We don't store personal images.</p>
          </div>
          <div className="trust-feature">
            <Users size={40} className="trust-icon" />
            <h3>Community</h3>
            <p>Join thousands of users sharing their cards daily.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-landing">
        <div className="footer-logo">
          <Sparkles size={24} style={{ color: '#059669' }} />
          <span>CardMaker AI</span>
        </div>
        <p>© {new Date().getFullYear()} CardMaker AI. All rights reserved.</p>
      </footer>

      <style jsx>{`
        :global(html), :global(body) {
          overflow-y: auto !important;
          height: auto !important;
        }
        .landing-shell-root {
          min-height: 100vh;
          background: white;
          color: #0f172a;
          font-family: var(--font-inter), sans-serif;
          overflow-x: hidden;
        }

        .promo-badge {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 6px 14px;
            background: #ecfdf5;
            color: #059669;
            border-radius: 99px;
            font-weight: 700;
            font-size: 0.85rem;
            margin-bottom: 1.5rem;
        }

        .hero-cta {
            margin-bottom: 2rem;
        }

        .social-proof {
            display: flex;
            align-items: center;
            gap: 12px;
            color: #64748b;
            font-weight: 500;
        }

        .avatars-group {
            display: flex;
            margin-left: 4px;
        }

        .avatar-s {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            border: 2px solid white;
            margin-left: -10px;
            object-fit: cover;
        }

        .section-title-wrap {
            text-align: center;
            margin-bottom: 3rem;
        }

        .section-title-main {
            font-size: 2.5rem;
            font-weight: 900;
            margin-bottom: 0.5rem;
        }

        .section-title-sub {
            color: #64748b;
            font-size: 1.1rem;
        }

        .cat-icon-wrap {
            width: 48px;
            height: 48px;
            background: #ffffff;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #059669;
            margin-bottom: 1.5rem;
            box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }

        .trust-dark-section {
            background: #0f172a;
            color: white;
            padding: 6rem 8%;
        }

        .trust-grid-wrap {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 4rem;
        }

        .trust-feature {
            text-align: center;
        }

        .trust-icon {
            color: #10b981;
            margin-bottom: 1.5rem;
        }

        .trust-feature h3 {
            font-size: 1.5rem;
            font-weight: 700;
            margin-bottom: 1rem;
        }

        .trust-feature p {
            color: #94a3b8;
        }

        .footer-landing {
            padding: 4rem 8%;
            border-top: 1px solid #f1f5f9;
            text-align: center;
        }

        .footer-logo {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            font-weight: 800;
            font-size: 1.2rem;
            margin-bottom: 1rem;
        }
      `}</style>
    </div>
  );
}
