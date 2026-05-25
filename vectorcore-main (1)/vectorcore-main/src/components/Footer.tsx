import React from 'react';
import { Link } from 'react-router-dom';
import { TwitterIcon, LinkedinIcon, InstagramIcon, GithubIcon, ArrowRightIcon } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/5 pt-20 pb-10" style={{ backgroundColor: '#000d1a' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="block mb-4">
              <img
                src="/logo.jpg"
                alt="Vector Core"
                className="h-12 w-auto object-contain"
                style={{ mixBlendMode: 'screen', filter: 'brightness(1.05)' }}
              />
            </Link>
            <p className="text-muted text-sm mb-6 leading-relaxed max-w-xs">
              We build high-converting digital experiences for modern brands. UI/UX, Motion, Graphic Design, Branding, AI, and Web Design — all under one roof.
            </p>
            <div className="flex items-center gap-4 text-muted">
              <a href="#" className="hover:text-white transition-colors"><TwitterIcon size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><LinkedinIcon size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><InstagramIcon size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><GithubIcon size={20} /></a>
            </div>
          </div>

          {/* Design Services */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Design</h4>
            <ul className="flex flex-col gap-3 text-sm text-muted">
              {[
                { label: 'UI/UX Design', path: '/services/ui-ux' },
                { label: 'Web Design', path: '/services/web-design' },
                { label: 'Graphic Design', path: '/services/graphic-design' },
                { label: 'Packaging Design', path: '/services/graphic-design' },
                { label: 'Illustration', path: '/services/graphic-design' },
                { label: 'Design Systems', path: '/services/ui-ux' },
              ].map((s) => (
                <li key={s.label}>
                  <Link to={s.path} className="hover:text-primary transition-colors">{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Creative & Tech Services */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Creative & Tech</h4>
            <ul className="flex flex-col gap-3 text-sm text-muted">
              {[
                { label: 'Motion Graphics', path: '/services/motion' },
                { label: 'Branding & Identity', path: '/services/branding' },
                { label: 'Logo Animation', path: '/services/motion' },
                { label: 'Social Media Videos', path: '/services/motion' },
                { label: 'AI Solutions', path: '/services/ai' },
                { label: 'Workflow Automation', path: '/services/ai' },
              ].map((s) => (
                <li key={s.label}>
                  <Link to={s.path} className="hover:text-primary transition-colors">{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company + Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Company</h4>
            <ul className="flex flex-col gap-3 text-sm text-muted mb-8">
              {[
                { label: 'About Us', path: '/about' },
                { label: 'Insights', path: '/insights' },
                { label: 'Our Work', path: '/work' },
                { label: 'How It Works', path: '/how-it-works' },
                { label: 'Pricing', path: '/pricing' },
                { label: 'Contact', path: '/contact' },
              ].map((s) => (
                <li key={s.label}>
                  <Link to={s.path} className="hover:text-primary transition-colors">{s.label}</Link>
                </li>
              ))}
            </ul>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Newsletter</h4>
            <p className="text-muted text-xs mb-3">Design tips & resources, weekly.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="bg-background border border-white/10 rounded-l-lg px-3 py-2 w-full text-sm focus:outline-none focus:border-primary transition-colors"
              />
              <button type="submit" className="bg-primary hover:bg-accent text-background px-3 py-2 rounded-r-lg transition-colors flex items-center font-bold">
                <ArrowRightIcon size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>© {new Date().getFullYear()} Vector Core Agency. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
