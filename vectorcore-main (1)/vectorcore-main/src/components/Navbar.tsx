import React, { useEffect, useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MenuIcon, XIcon, ChevronDownIcon, ChevronRightIcon,
  CodeIcon, PaletteIcon, PenToolIcon, VideoIcon, SparklesIcon,
  CpuIcon, ImageIcon, LayoutIcon, SmartphoneIcon,
  PackageIcon, ZapIcon, MonitorIcon
} from 'lucide-react';

const services = [
  {
    category: 'Design', color: 'text-blue-400',
    items: [
      { label: 'UI/UX Design',   path: '/services/ui-ux',         icon: PenToolIcon, desc: 'User research, wireframes & hi-fi interfaces' },
      { label: 'Web Design',     path: '/services/web-design',     icon: CodeIcon,    desc: 'Fast, responsive & conversion-focused websites' },
      { label: 'Graphic Design', path: '/services/graphic-design', icon: ImageIcon,   desc: 'Print, social media, ads & packaging' },
    ],
  },
  {
    category: 'Creative', color: 'text-emerald-400',
    items: [
      { label: 'Motion Graphics',     path: '/services/motion',         icon: VideoIcon,    desc: 'Explainers, UI animations & video ads' },
      { label: 'Branding & Identity', path: '/services/branding',       icon: SparklesIcon, desc: 'Logo, brand guidelines & visual systems' },
      { label: 'Illustration',        path: '/services/graphic-design', icon: PaletteIcon,  desc: 'Custom illustration & icon systems' },
    ],
  },
  {
    category: 'Technology', color: 'text-purple-400',
    items: [
      { label: 'AI Solutions',        path: '/services/ai',         icon: CpuIcon,     desc: 'Chatbots, automation & LLM integration' },
      { label: 'Web Development',     path: '/services/web-design', icon: MonitorIcon, desc: 'React, Next.js & full-stack apps' },
      { label: 'Workflow Automation', path: '/services/ai',         icon: ZapIcon,     desc: 'AI-powered business automation' },
    ],
  },
  {
    category: 'Specialty', color: 'text-amber-400',
    items: [
      { label: 'Packaging Design', path: '/services/graphic-design', icon: PackageIcon,    desc: 'Product packaging that sells on the shelf' },
      { label: 'App Design',       path: '/services/ui-ux',          icon: SmartphoneIcon, desc: 'iOS & Android native experiences' },
      { label: 'Design Systems',   path: '/services/ui-ux',          icon: LayoutIcon,     desc: 'Scalable component libraries in Figma' },
    ],
  },
];

const navLinks = [
  { name: 'Work',     path: '/work' },
  { name: 'Insights', path: '/insights' },
  { name: 'Pricing',  path: '/pricing' },
  { name: 'About',    path: '/about' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled]           = useState(false);
  const [mobileOpen, setMobileOpen]           = useState(false);
  const [desktopServOpen, setDesktopServOpen] = useState(false);
  const [mobileServOpen, setMobileServOpen]   = useState(false);
  const location   = useLocation();
  const dropRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDesktopServOpen(false);
    setMobileServOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setDesktopServOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  return (
    <>
      {/* ── TOP BAR ── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-panel py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">

          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img src="/logo.jpg" alt="Vector Core" className="h-12 w-auto object-contain" style={{ mixBlendMode: 'screen', filter: 'brightness(1.05)' }} />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            <div ref={dropRef} className="relative">
              <button
                onClick={() => setDesktopServOpen(v => !v)}
                onMouseEnter={() => setDesktopServOpen(true)}
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-primary ${location.pathname.startsWith('/services') ? 'text-primary' : 'text-muted'}`}
              >
                Services
                <motion.span animate={{ rotate: desktopServOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDownIcon size={15} />
                </motion.span>
              </button>
              <AnimatePresence>
                {desktopServOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.97 }}
                    transition={{ duration: 0.18 }}
                    onMouseLeave={() => setDesktopServOpen(false)}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[820px] rounded-2xl shadow-2xl p-6 border border-primary/15"
                    style={{ background: 'rgba(0,20,40,0.98)', backdropFilter: 'blur(24px)' }}
                  >
                    <div className="grid grid-cols-4 gap-6">
                      {services.map(g => (
                        <div key={g.category}>
                          <p className={`text-xs font-bold uppercase tracking-widest mb-4 ${g.color}`}>{g.category}</p>
                          <div className="flex flex-col gap-0.5">
                            {g.items.map(item => (
                              <Link key={item.label} to={item.path} onClick={() => setDesktopServOpen(false)}
                                className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group">
                                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-muted group-hover:text-primary group-hover:border-primary/50 group-hover:bg-primary/10 transition-all flex-shrink-0 mt-0.5">
                                  <item.icon size={14} />
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-white group-hover:text-primary transition-colors">{item.label}</p>
                                  <p className="text-xs text-muted leading-snug mt-0.5">{item.desc}</p>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
                      <p className="text-sm text-muted">Not sure what you need?</p>
                      <Link to="/contact" onClick={() => setDesktopServOpen(false)} className="text-sm font-medium text-primary hover:text-white transition-colors">
                        Book a free consultation →
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.map(link => (
              <Link key={link.name} to={link.path}
                className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname === link.path ? 'text-primary' : 'text-muted'}`}>
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link to="/contact" className="hidden lg:block bg-primary hover:bg-accent text-background px-6 py-2.5 rounded-full text-sm font-bold transition-all glow-cyan flex-shrink-0">
            Book a Call
          </Link>

          {/* Hamburger */}
          <button onClick={() => setMobileOpen(v => !v)} className="lg:hidden p-2 rounded-xl hover:bg-white/10 transition-colors text-white" aria-label="Menu">
            {mobileOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </header>

      {/* ── MOBILE SLIDE-IN MENU ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.28 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm flex flex-col lg:hidden"
              style={{ background: '#001428', borderLeft: '1px solid rgba(0,255,255,0.1)' }}
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 flex-shrink-0">
                <img src="/logo.jpg" alt="Vector Core" className="h-10 w-auto object-contain" style={{ mixBlendMode: 'screen' }} />
                <button onClick={() => setMobileOpen(false)} className="p-2 rounded-xl hover:bg-white/10 transition-colors">
                  <XIcon size={22} className="text-white" />
                </button>
              </div>

              {/* Scrollable links */}
              <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-3">

                {/* Services accordion */}
                <button
                  onClick={() => setMobileServOpen(v => !v)}
                  className="w-full flex items-center justify-between px-2 py-4 border-b border-white/10 text-base font-bold text-white"
                >
                  <span>Services</span>
                  <motion.span animate={{ rotate: mobileServOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDownIcon size={20} className="text-primary" />
                  </motion.span>
                </button>

                <AnimatePresence>
                  {mobileServOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="py-3 space-y-4">
                        {services.map(g => (
                          <div key={g.category}>
                            <p className={`text-xs font-bold uppercase tracking-widest px-2 mb-2 ${g.color}`}>{g.category}</p>
                            {g.items.map(item => (
                              <Link
                                key={item.label}
                                to={item.path}
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/5 active:bg-white/10 transition-colors"
                              >
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 bg-white/5 border border-white/10 ${g.color}`}>
                                  <item.icon size={16} />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-sm font-semibold text-white leading-tight">{item.label}</p>
                                  <p className="text-xs text-muted truncate">{item.desc}</p>
                                </div>
                                <ChevronRightIcon size={14} className="text-muted flex-shrink-0 ml-auto" />
                              </Link>
                            ))}
                          </div>
                        ))}

                        {/* All services link */}
                        <Link to="/services" onClick={() => setMobileOpen(false)}
                          className="flex items-center justify-center gap-2 mx-2 py-3 rounded-xl border border-primary/30 text-primary text-sm font-bold hover:bg-primary/10 transition-colors">
                          View All Services →
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Main links */}
                {navLinks.map(link => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-2 py-4 border-b border-white/10 text-base font-bold transition-colors ${location.pathname === link.path ? 'text-primary' : 'text-white'}`}
                  >
                    {link.name}
                    <ChevronRightIcon size={16} className="text-muted" />
                  </Link>
                ))}

                <Link to="/contact" onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between px-2 py-4 border-b border-white/10 text-base font-bold text-white">
                  Contact
                  <ChevronRightIcon size={16} className="text-muted" />
                </Link>
              </div>

              {/* Fixed bottom CTA */}
              <div className="flex-shrink-0 p-4 border-t border-white/10">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full bg-primary hover:bg-accent text-background text-center py-4 rounded-2xl text-base font-bold transition-all glow-cyan"
                >
                  Book a Free Call
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
