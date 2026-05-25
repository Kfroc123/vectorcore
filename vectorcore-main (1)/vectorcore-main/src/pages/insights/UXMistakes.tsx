import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeftIcon, ClockIcon, CalendarIcon, ArrowRightIcon, ShareIcon, CheckIcon, XIcon } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };

const IMG = {
  hero:    'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&q=80',
  research:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80',
  mobile:  'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80',
  laptop:  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80',
  team:    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80',
};

const mistakes = [
  {
    num:'01', title:'Designing for yourself, not your user',
    img: IMG.research, imgAlt: 'User research session with real users',
    tagColor:'text-red-400', borderColor:'border-red-500', cost:'Costs you: Your entire user base',
    problem:'The most common mistake in failing products. The founder builds based on their own mental model — their preferences, their familiarity — without ever sitting with a real user. The result makes perfect sense to its creator and zero sense to everyone else.',
    signs:['No user research done before designing anything','Internal jargon used in the UI that users don\'t recognise','Features that seemed obvious to the team confuse new users','High drop-off on pages the team thinks are "simple"'],
    fix:'Run 5 user interviews before designing anything. Ask users to walk through your current product out loud — watch every hesitation. Each one is a design problem waiting to be fixed.',
    stat:'Companies doing regular user research have 85% fewer usability issues at launch.'
  },
  {
    num:'02', title:'No clear visual hierarchy',
    img: IMG.laptop, imgAlt: 'Designer working on visual hierarchy in layout',
    tagColor:'text-orange-400', borderColor:'border-orange-500', cost:'Costs you: Attention and direction',
    problem:'Visual hierarchy tells the user\'s eye where to look first, second, and third. Without it, every element competes for equal attention — the result is visual noise that causes users to look at everything randomly and act on nothing.',
    signs:['All text appears at roughly the same size and weight','Every button looks equally important on the page','Users ask "what am I supposed to do here?"','Page feels cluttered even with limited content'],
    fix:'Apply the 3-level rule: one dominant element (H1/hero), one secondary element (subheading/CTA), everything else supporting. Nothing should compete at the same visual level.',
    stat:'94% of first impressions are design-related — visual hierarchy is the #1 factor.'
  },
  {
    num:'03', title:'Treating mobile as an afterthought',
    img: IMG.mobile, imgAlt: 'Mobile phone showing responsive app design',
    tagColor:'text-yellow-400', borderColor:'border-yellow-500', cost:'Costs you: 60%+ of your traffic',
    problem:'Over 60% of web traffic is mobile. Yet most products we audit have mobile experiences that are clearly desktop layouts squeezed into a small screen — tiny tap targets, horizontal scrolling, text that requires zooming. It\'s a conversion disaster.',
    signs:['Mobile version is just a shrunken desktop layout','Buttons smaller than 44px tall — hard to tap accurately','Forms require zooming to fill in fields','Navigation is difficult or hidden on mobile'],
    fix:'Design mobile-first. Start with the smallest screen and build up, not the other way around. This forces you to prioritise what truly matters on each page before adding extras for larger screens.',
    stat:'Mobile-first redesigns increase mobile conversions by an average of 67%.'
  },
  {
    num:'04', title:'Burying the value proposition below the fold',
    img: null, imgAlt: '',
    tagColor:'text-pink-400', borderColor:'border-pink-500', cost:'Costs you: Every first-time visitor',
    problem:'A visitor lands with one question: "What is this, and is it for me?" If your homepage doesn\'t answer in 5 seconds, they leave. Yet most startups bury their value proposition below the fold inside company-speak paragraphs nobody reads past the first sentence.',
    signs:['Headline talks about what you do, not what users get','The real benefit is explained halfway down the page','Visitors must scroll to understand the product','Homepage bounce rate above 70%'],
    fix:'Above-fold = who this is for + what they get + why now. Test it: ask someone unfamiliar with your product to explain it back to you in 10 seconds. If they can\'t, rewrite the headline.',
    stat:'Clear above-fold value propositions reduce bounce rate by an average of 40%.'
  },
  {
    num:'05', title:'Ignoring empty states, error states, and loading states',
    img: IMG.team, imgAlt: 'Product team reviewing app states and user flows',
    tagColor:'text-violet-400', borderColor:'border-violet-500', cost:'Costs you: User trust and early retention',
    problem:'New user signs up, sees a blank screen. No guidance, no next step. Or they fill a form wrong and get a generic "Error" message. These micro-moments of confusion cause users to abandon products they might otherwise love — and they never come back.',
    signs:['Empty dashboard with no onboarding prompt or CTA','Error messages that just say "Something went wrong"','No loading state — UI freezes silently','No success confirmation after completing key actions'],
    fix:'Map every empty, loading, error, and success state in your product. Design each one intentionally. An empty state should explain what goes there and include a direct CTA to fill it.',
    stat:'Products with well-designed empty states see 3× higher Day-7 user retention.'
  },
];

export function UXMistakes() {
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
            <ArrowLeftIcon size={16} className="group-hover:-translate-x-1 transition-transform"/> Back to Insights
          </Link>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-8">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold px-3 py-1 rounded-full">UX Strategy</span>
            <span className="bg-white/5 border border-white/10 text-muted text-xs px-3 py-1 rounded-full flex items-center gap-1"><ClockIcon size={12}/> 7 min read</span>
            <span className="bg-white/5 border border-white/10 text-muted text-xs px-3 py-1 rounded-full flex items-center gap-1"><CalendarIcon size={12}/> April 2025</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">The 5 Most <span className="text-gradient">Expensive UX Mistakes</span> Startups Make</h1>
          <p className="text-xl text-muted leading-relaxed">We've audited over 80 digital products across fintech, SaaS, e-commerce, and healthcare. These 5 mistakes appear in nearly every failing product — and every single one is avoidable.</p>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-12 rounded-2xl overflow-hidden">
          <img src={IMG.hero} alt="UX audit and strategy session" className="w-full h-72 object-cover"/>
          <p className="text-xs text-muted text-center mt-2 italic">We've seen these 5 patterns across 80+ product audits</p>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <p className="text-gray-300 text-lg leading-relaxed mb-10">Bad UX isn't an aesthetic problem — it's a revenue problem. Every friction point is a percentage of users who leave and never return. Here are the 5 patterns we see most often, with exactly how to fix each one.</p>

          <div className="space-y-10">
            {mistakes.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className={`glass-panel rounded-2xl overflow-hidden border-l-4 ${m.borderColor}`}>
                <div className="p-8">
                  <div className="flex items-start gap-4 mb-3">
                    <div className={`text-5xl font-display font-bold ${m.tagColor} opacity-20 flex-shrink-0 leading-none`}>{m.num}</div>
                    <div>
                      <span className={`text-xs font-bold uppercase tracking-widest ${m.tagColor} mb-1 block`}>Mistake #{m.num}</span>
                      <h2 className="text-2xl font-bold">{m.title}</h2>
                    </div>
                  </div>
                  <div className="inline-block mb-4 text-xs font-medium text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-1 rounded-full">💸 {m.cost}</div>
                  <p className="text-muted leading-relaxed mb-5">{m.problem}</p>

                  {m.img && (
                    <img src={m.img} alt={m.imgAlt} className="w-full h-52 object-cover rounded-xl mb-5" loading="lazy"/>
                  )}

                  <div className="bg-background/50 rounded-xl p-5 mb-4 border border-white/5">
                    <p className="text-sm font-bold text-red-400 mb-3 flex items-center gap-2"><XIcon size={14}/> Warning signs you have this problem:</p>
                    <ul className="space-y-2">
                      {m.signs.map((s,j) => <li key={j} className="flex items-start gap-2 text-sm text-muted"><span className="text-red-400 mt-0.5 flex-shrink-0">—</span>{s}</li>)}
                    </ul>
                  </div>
                  <div className="bg-primary/5 rounded-xl p-5 mb-4 border border-primary/20">
                    <p className="text-sm font-bold text-primary mb-2 flex items-center gap-2"><CheckIcon size={14}/> The fix:</p>
                    <p className="text-sm text-gray-300 leading-relaxed">{m.fix}</p>
                  </div>
                  <p className="text-xs text-primary/70 italic">📊 {m.stat}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="glass-panel p-8 rounded-2xl border border-primary/20 mt-10 mb-4">
            <h2 className="text-2xl font-bold mb-4">The honest truth</h2>
            <p className="text-muted leading-relaxed mb-4">Every one of these is common because they're invisible from the inside. When you build something, you can't unsee your knowledge of how it works. That's why outside perspective — from real users and experienced UX practitioners — is so valuable.</p>
            <p className="text-gray-300 leading-relaxed">If you recognise your product in any of these, the good news is all of them are fixable — often faster and cheaper than you'd expect.</p>
          </div>
        </motion.div>

        <div className="flex items-center justify-between my-10 py-6 border-y border-white/5">
          <p className="text-muted text-sm">Found this useful? Share it.</p>
          <button onClick={share} className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 border border-primary/20 text-primary text-sm font-medium px-4 py-2 rounded-full transition-all">
            <ShareIcon size={14}/> {copied ? '✓ Copied!' : 'Copy link'}
          </button>
        </div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="glass-panel p-10 rounded-2xl text-center border border-primary/20 mb-16">
          <h3 className="text-2xl font-bold mb-3">Is your product making these mistakes?</h3>
          <p className="text-muted mb-6">Book a free UX audit — we'll tell you exactly what's costing you users and how to fix it.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full transition-all glow-cyan hover:-translate-y-1">Get a Free UX Audit <ArrowRightIcon size={18}/></Link>
        </motion.div>

        <h3 className="text-xl font-bold mb-5">More Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link to="/insights/ux-conversion" className="glass-panel p-6 rounded-2xl hover:-translate-y-1 transition-all group hover:border-primary/30">
            <span className="text-xs text-primary font-bold uppercase tracking-wider mb-2 block">Conversion</span>
            <h4 className="font-bold group-hover:text-primary transition-colors leading-snug">7 UX Changes That Will Double Your Conversion Rate</h4>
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
