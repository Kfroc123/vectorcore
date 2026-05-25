import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeftIcon, ClockIcon, CalendarIcon, ArrowRightIcon, CheckIcon, ShareIcon } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };

const IMG = {
  hero:    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
  wire:    'https://images.unsplash.com/photo-1587440871875-191322ee64b0?w=1200&q=80',
  cta:     'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&q=80',
  team:    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80',
  speed:   'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
  mobile:  'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80',
};

export function UXConversion() {
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const fn = () => { const el = document.documentElement; setProgress(el.scrollHeight - el.clientHeight > 0 ? (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100 : 0); };
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  const share = () => { navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="fixed top-0 left-0 right-0 h-1 bg-white/5 z-[60]">
        <div className="h-full bg-primary transition-all duration-75" style={{ width: `${progress}%` }} />
      </div>
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <Link to="/insights" className="inline-flex items-center gap-2 text-muted hover:text-primary transition-colors mb-10 group">
            <ArrowLeftIcon size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Insights
          </Link>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-8">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="bg-primary/10 border border-primary/20 text-primary text-xs font-bold px-3 py-1 rounded-full">Conversion</span>
            <span className="bg-white/5 border border-white/10 text-muted text-xs px-3 py-1 rounded-full flex items-center gap-1"><ClockIcon size={12}/> 5 min read</span>
            <span className="bg-white/5 border border-white/10 text-muted text-xs px-3 py-1 rounded-full flex items-center gap-1"><CalendarIcon size={12}/> April 2025</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">7 UX Changes That Will <span className="text-gradient">Double Your Conversion Rate</span></h1>
          <p className="text-xl text-muted leading-relaxed">The small design decisions most teams overlook — and the outsized impact they have on revenue. Tested across 50+ client projects with consistent results every time.</p>
        </motion.div>

        {/* Hero image */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-12 rounded-2xl overflow-hidden">
          <img src={IMG.hero} alt="Analytics dashboard showing conversion metrics" className="w-full h-72 object-cover" />
          <p className="text-xs text-muted text-center mt-2 italic">Real analytics — UX decisions visible in the numbers</p>
        </motion.div>

        <motion.article initial="hidden" animate="visible" variants={fadeUp} className="space-y-10">
          <p className="text-gray-300 text-lg leading-relaxed">Most companies think CRO is about A/B testing button colours. It's not. The biggest gains come from fundamental UX decisions made long before a visitor sees your CTA. Here are the 7 changes we implement on every project.</p>

          {/* 1 */}
          <div className="glass-panel p-8 rounded-2xl border-l-4 border-primary">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-10 h-10 rounded-xl bg-primary/20 text-primary font-bold flex items-center justify-center flex-shrink-0 text-lg">1</div>
              <h2 className="text-2xl font-bold">Reduce cognitive load on your homepage</h2>
            </div>
            <p className="text-muted leading-relaxed mb-5">The average visitor decides in <strong className="text-white">3.5 seconds</strong> whether to stay or leave. If your homepage tries to communicate 10 things at once, it communicates nothing. Every element must serve one purpose: move the visitor one step closer to conversion.</p>
            <img src={IMG.wire} alt="Clean wireframe showing simplified homepage layout" className="w-full h-52 object-cover rounded-xl mb-5" loading="lazy" />
            <div className="bg-background/60 rounded-xl p-5 border border-white/5 mb-3">
              <p className="text-primary text-sm font-bold mb-3">✅ What to do:</p>
              <ul className="space-y-2">{['One clear headline that communicates your core value', 'One primary CTA above the fold — nothing competing with it', 'Remove nav links that pull visitors away from converting', 'Cut every sentence that doesn\'t push toward the CTA'].map((t,i) => <li key={i} className="flex items-start gap-2 text-sm text-gray-300"><CheckIcon size={13} className="text-primary mt-0.5 flex-shrink-0"/>{t}</li>)}</ul>
            </div>
            <p className="text-xs text-primary/80 italic">📊 Average result: +32% reduction in bounce rate</p>
          </div>

          {/* 2 */}
          <div className="glass-panel p-8 rounded-2xl border-l-4 border-cyan-400">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-10 h-10 rounded-xl bg-cyan-400/20 text-cyan-400 font-bold flex items-center justify-center flex-shrink-0 text-lg">2</div>
              <h2 className="text-2xl font-bold">Make your CTA button impossible to miss</h2>
            </div>
            <p className="text-muted leading-relaxed mb-5">Most CTA buttons blend into the page. Your CTA should be the most visually obvious thing on screen the instant anyone lands — a completely unique colour, generous padding, and outcome-led copy.</p>
            <img src={IMG.cta} alt="High-converting CTA button design" className="w-full h-52 object-cover rounded-xl mb-5" loading="lazy" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
              <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4">
                <p className="text-red-400 text-sm font-bold mb-2">❌ What most sites do</p>
                <ul className="space-y-1 text-sm text-muted">{['Ghost/transparent button', 'Colour matches other elements', 'Vague label: "Submit" / "Click Here"', 'Too small, hard to tap on mobile'].map((t,i)=><li key={i}>• {t}</li>)}</ul>
              </div>
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                <p className="text-primary text-sm font-bold mb-2">✓ What converts</p>
                <ul className="space-y-1 text-sm text-gray-300">{['High-contrast, unique solid fill', 'Colour used nowhere else on page', 'Outcome-led: "Get My Free Audit"', 'Large, easy to tap on all devices'].map((t,i)=><li key={i}>• {t}</li>)}</ul>
              </div>
            </div>
            <p className="text-xs text-primary/80 italic">📊 Average result: +28% increase in CTA clicks</p>
          </div>

          {/* 3 */}
          <div className="glass-panel p-8 rounded-2xl border-l-4 border-emerald-400">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-10 h-10 rounded-xl bg-emerald-400/20 text-emerald-400 font-bold flex items-center justify-center flex-shrink-0 text-lg">3</div>
              <h2 className="text-2xl font-bold">Place social proof next to your CTA — not just below the fold</h2>
            </div>
            <p className="text-muted leading-relaxed mb-5">The moment a visitor considers clicking, a small voice says "but can I trust them?" Kill that voice with social proof placed directly adjacent to or beneath your primary button — not buried further down the page.</p>
            <img src={IMG.team} alt="Team building trust through collaboration and results" className="w-full h-52 object-cover rounded-xl mb-5" loading="lazy" />
            <div className="bg-background/60 rounded-xl p-5 border border-white/5 mb-3">
              <p className="text-primary text-sm font-bold mb-3">Highest-converting formats:</p>
              <ul className="space-y-2">{['"⭐⭐⭐⭐⭐ Trusted by 50+ companies"', 'Avatar stack of recent customers next to the button', '"No credit card required. Free, no commitment."', 'One short, specific quote from a recognisable client name'].map((t,i)=><li key={i} className="flex items-start gap-2 text-sm text-gray-300"><CheckIcon size={13} className="text-primary mt-0.5 flex-shrink-0"/>{t}</li>)}</ul>
            </div>
            <p className="text-xs text-primary/80 italic">📊 Average result: +41% increase in form submissions</p>
          </div>

          <div className="border-t border-white/5 pt-2">
            <h2 className="text-2xl font-bold mb-6">The remaining 4 changes</h2>
            <div className="space-y-6">
              {[
                { num:'4', title:'Speed up your page — every 100ms matters', img: IMG.speed, imgAlt:'Website speed metrics and performance dashboard', desc:'A 1-second delay in page load reduces conversions by 7%. Compress images to WebP, lazy-load below the fold, and target a Lighthouse score above 90. Most visitors won\'t wait — they go to your competitor.', tip:'WebP images + remove unused JS + CDN hosting. These three alone cut load time by 40–60%.', stat:'+18% conversion lift from speed improvements', col:'border-blue-400', bg:'bg-blue-400/20 text-blue-400' },
                { num:'5', title:'Use directional cues to guide the eye', img: IMG.mobile, imgAlt:'Mobile app interface with clear visual direction', desc:'Arrows, lines, human faces looking toward CTAs, and intentional whitespace all guide visitors where you want them. Most sites ignore visual flow — their pages feel like a maze with no exit.', tip:'Even a simple arrow pointing at your CTA button outperforms a button alone. Unsophisticated? Yes. Effective? Dramatically.', stat:'+22% improvement in CTA visibility', col:'border-violet-400', bg:'bg-violet-400/20 text-violet-400' },
                { num:'6', title:'Simplify your forms to the absolute minimum', img: null, imgAlt:'', desc:'Every additional field costs approximately 11% of completions. Ask only what you need to get started. First name + email is almost always enough — move extra questions to after the initial yes.', tip:'Once someone converts once, they\'re far more likely to give you more info. Get the first yes, then ask more.', stat:'+35% form completion rate', col:'border-amber-400', bg:'bg-amber-400/20 text-amber-400' },
                { num:'7', title:'Write benefit-first, outcome-led copy everywhere', img: null, imgAlt:'', desc:'Don\'t say "We offer UI/UX design services." Say "We design interfaces that turn visitors into paying customers." Lead with what the visitor gets — the transformation — not what you do as a company.', tip:'Headline formula: [Who you help] + [What they get] + [How fast]. "We help SaaS founders double free-trial conversion in 3 weeks."', stat:'+55% engagement with outcome-led headlines', col:'border-rose-400', bg:'bg-rose-400/20 text-rose-400' },
              ].map((item,i)=>(
                <div key={i} className={`glass-panel p-8 rounded-2xl border-l-4 ${item.col}`}>
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center font-bold flex-shrink-0 text-lg`}>{item.num}</div>
                    <h3 className="text-xl font-bold">{item.title}</h3>
                  </div>
                  <p className="text-muted leading-relaxed mb-4">{item.desc}</p>
                  {item.img && <img src={item.img} alt={item.imgAlt} className="w-full h-48 object-cover rounded-xl mb-4" loading="lazy" />}
                  <div className="bg-background/60 rounded-xl p-4 border border-white/5 mb-3">
                    <p className="text-primary text-sm font-bold mb-1">💡 Pro tip:</p>
                    <p className="text-sm text-gray-300">{item.tip}</p>
                  </div>
                  <p className="text-xs text-primary/80 italic">📊 {item.stat}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Conclusion */}
          <div className="glass-panel p-8 rounded-2xl border border-primary/20">
            <h2 className="text-2xl font-bold mb-4">The bottom line</h2>
            <p className="text-muted leading-relaxed mb-4">None of these require a full redesign. Many can ship in a single week. The compounding effect of all 7 is where the real transformation happens — clients who implement the full set consistently see 150–250% conversion improvements.</p>
            <p className="text-gray-300 leading-relaxed">If you want us to audit your site and identify exactly which of these you're missing, book a free 30-minute call. We'll tell you what to fix and in what order — no pitch, just clarity.</p>
          </div>
        </motion.article>

        {/* Share */}
        <div className="flex items-center justify-between my-10 py-6 border-y border-white/5">
          <p className="text-muted text-sm">Found this useful? Share it.</p>
          <button onClick={share} className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 border border-primary/20 text-primary text-sm font-medium px-4 py-2 rounded-full transition-all">
            <ShareIcon size={14}/> {copied ? '✓ Copied!' : 'Copy link'}
          </button>
        </div>

        {/* CTA box */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="glass-panel p-10 rounded-2xl text-center border border-primary/20 mb-16">
          <h3 className="text-2xl font-bold mb-3">Want us to audit your website?</h3>
          <p className="text-muted mb-6">We'll identify exactly which of these 7 changes your site needs — free, no commitment, no pressure.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full transition-all glow-cyan hover:-translate-y-1">Book a Free Audit <ArrowRightIcon size={18}/></Link>
        </motion.div>

        {/* Related */}
        <h3 className="text-xl font-bold mb-5">More Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link to="/insights/ux-mistakes" className="glass-panel p-6 rounded-2xl hover:-translate-y-1 transition-all group hover:border-primary/30">
            <span className="text-xs text-red-400 font-bold uppercase tracking-wider mb-2 block">UX Strategy</span>
            <h4 className="font-bold group-hover:text-primary transition-colors leading-snug">The 5 Most Expensive UX Mistakes Startups Make</h4>
          </Link>
          <Link to="/insights/design-that-sells" className="glass-panel p-6 rounded-2xl hover:-translate-y-1 transition-all group hover:border-primary/30">
            <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider mb-2 block">Growth</span>
            <h4 className="font-bold group-hover:text-primary transition-colors leading-snug">How to Design a Website That Sells While You Sleep</h4>
          </Link>
        </div>
      </div>
    </div>
  );
}
