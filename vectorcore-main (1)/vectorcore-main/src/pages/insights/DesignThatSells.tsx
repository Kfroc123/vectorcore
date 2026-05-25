import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeftIcon, ClockIcon, CalendarIcon, ArrowRightIcon, ShareIcon, CheckIcon } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };

const IMG = {
  hero:       'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=1200&q=80',
  funnel:     'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=1200&q=80',
  trust:      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80',
  automation: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=1200&q=80',
  speed:      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
};

export function DesignThatSells() {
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
            <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full">Growth</span>
            <span className="bg-white/5 border border-white/10 text-muted text-xs px-3 py-1 rounded-full flex items-center gap-1"><ClockIcon size={12}/> 6 min read</span>
            <span className="bg-white/5 border border-white/10 text-muted text-xs px-3 py-1 rounded-full flex items-center gap-1"><CalendarIcon size={12}/> April 2025</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">How to Design a Website That <span className="text-gradient">Sells While You Sleep</span></h1>
          <p className="text-xl text-muted leading-relaxed">A conversion-first framework for building digital products that generate leads, signups, and sales 24/7 — without you needing to be present for any of it.</p>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-12 rounded-2xl overflow-hidden">
          <img src={IMG.hero} alt="Digital marketing strategy and sales funnel overview" className="w-full h-72 object-cover"/>
          <p className="text-xs text-muted text-center mt-2 italic">The framework we use behind our highest-performing client sites</p>
        </motion.div>

        <motion.article initial="hidden" animate="visible" variants={fadeUp} className="space-y-12">
          <p className="text-gray-300 text-lg leading-relaxed">Your website should be your best salesperson — available 24 hours a day, never tired, never forgetting to ask for the close. Most websites are the opposite: passive brochures that present information and hope visitors figure out what to do next. Here's the framework that changes that.</p>

          {/* Step 1 */}
          <div className="glass-panel p-8 rounded-2xl border-l-4 border-primary">
            <h2 className="text-2xl font-bold mb-5">Step 1: Map the customer journey before touching design</h2>
            <p className="text-muted leading-relaxed mb-6">Every visitor arrives with a job to be done — they have a problem and are evaluating whether you can solve it. Before opening any design tool, map the journey from first visit to conversion.</p>
            <img src={IMG.funnel} alt="Sales funnel analytics and customer journey mapping" className="w-full h-52 object-cover rounded-xl mb-6" loading="lazy"/>
            <div className="space-y-3">
              {[
                { stage:'Awareness',  q:'"What is this place?"',         action:'Hero section answers in 3 seconds' },
                { stage:'Interest',   q:'"Is this relevant to me?"',      action:'Value proposition and use cases clarify fit' },
                { stage:'Desire',     q:'"Can I trust them?"',            action:'Social proof, results, case studies build credibility' },
                { stage:'Action',     q:'"What do I do next?"',           action:'Clear, singular CTA removes all decision friction' },
              ].map((row,i)=>(
                <div key={i} className="glass-panel p-4 rounded-xl flex flex-col md:flex-row md:items-center gap-3 bg-background/40">
                  <span className="text-primary font-bold text-sm w-24 flex-shrink-0">{row.stage}</span>
                  <span className="text-muted text-sm italic flex-1">"{row.q}"</span>
                  <span className="text-gray-300 text-sm">→ {row.action}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Step 2 */}
          <div className="glass-panel p-8 rounded-2xl border-l-4 border-cyan-400">
            <h2 className="text-2xl font-bold mb-5">Step 2: Build trust systematically, not randomly</h2>
            <p className="text-muted leading-relaxed mb-6">Trust isn't built with one element — it's built through a layered system of signals that appear consistently throughout the user journey. Miss any layer and you lose visitors who needed that specific signal to convert.</p>
            <img src={IMG.trust} alt="Team building trust through consistency and results" className="w-full h-52 object-cover rounded-xl mb-6" loading="lazy"/>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { layer:'Layer 1: Visual credibility', items:['Professional design quality', 'Consistent brand identity', 'High-quality imagery throughout'] },
                { layer:'Layer 2: Social proof',       items:['Client testimonials with real names', 'Logos of recognisable clients', 'Case study results with specific numbers'] },
                { layer:'Layer 3: Authority signals',  items:['Specific expertise claims', 'Number of projects or years experience', 'Media mentions or awards'] },
                { layer:'Layer 4: Risk removal',       items:['Money-back guarantee or free trial', '"Free, no commitment" offer', 'Response time commitment'] },
              ].map((g,i)=>(
                <div key={i} className="bg-background/50 rounded-xl p-5 border border-white/5">
                  <h4 className="text-sm font-bold text-primary mb-3">{g.layer}</h4>
                  <ul className="space-y-1.5">{g.items.map((item,j)=><li key={j} className="flex items-start gap-2 text-sm text-muted"><CheckIcon size={12} className="text-primary mt-0.5 flex-shrink-0"/>{item}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>

          {/* Step 3 */}
          <div className="glass-panel p-8 rounded-2xl border-l-4 border-emerald-400">
            <h2 className="text-2xl font-bold mb-5">Step 3: Design a conversion funnel, not just a homepage</h2>
            <p className="text-muted leading-relaxed mb-6">A homepage is a page. A funnel is a system. The difference is intentionality — every section exists to move the visitor one step closer to the conversion event, in a deliberate sequence.</p>
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/30 to-transparent"/>
              {[
                { title:'Hook — Above fold',    desc:'Outcome-led headline that qualifies the right visitor instantly. Not "We make apps" — "We design apps that retain users 3× longer."' },
                { title:'Amplify — The problem', desc:'Describe the problem your visitor experiences so accurately they feel understood. This builds instant connection and keeps them reading.' },
                { title:'Solution — Your offer', desc:'Present the transformation clearly. Not your features — what does life look like after working with you? Lead with the outcome.' },
                { title:'Proof — Evidence',      desc:'Case studies, testimonials, metrics. Specificity builds credibility. "45% retention increase" beats "improved UX" every single time.' },
                { title:'CTA — The close',       desc:'One action. Low friction. Outcome-led label. Position it where trust is fully established, not just at the top of the page.' },
              ].map((step,i)=>(
                <div key={i} className="pl-14 pb-8 relative">
                  <div className="absolute left-4 top-1.5 w-4 h-4 rounded-full bg-primary border-2 border-background"/>
                  <h3 className="font-bold mb-1">{step.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Step 4 */}
          <div className="glass-panel p-8 rounded-2xl border-l-4 border-blue-400">
            <h2 className="text-2xl font-bold mb-5">Step 4: Optimise for speed and performance</h2>
            <p className="text-muted leading-relaxed mb-5">The most beautiful funnel in the world is worthless if it takes 5 seconds to load. For every 1-second delay, conversions drop by 7%. Speed is a direct conversion factor — not just an SEO concern.</p>
            <img src={IMG.speed} alt="Website performance and speed optimization dashboard" className="w-full h-48 object-cover rounded-xl mb-5" loading="lazy"/>
            <div className="space-y-3">
              {[
                { metric:'Time to First Contentful Paint', target:'< 1.8s', impact:'First impression speed' },
                { metric:'Largest Contentful Paint',       target:'< 2.5s', impact:'Perceived full load' },
                { metric:'Cumulative Layout Shift',        target:'< 0.1',  impact:'Visual stability' },
                { metric:'Google Lighthouse Score',        target:'90+',    impact:'Overall performance rating' },
              ].map((row,i)=>(
                <div key={i} className="flex items-center justify-between text-sm py-3 border-b border-white/5 last:border-0">
                  <span className="text-gray-300">{row.metric}</span>
                  <div className="flex items-center gap-6">
                    <span className="text-muted text-xs">{row.impact}</span>
                    <span className="text-primary font-bold">{row.target}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 5 */}
          <div className="glass-panel p-8 rounded-2xl border-l-4 border-violet-400">
            <h2 className="text-2xl font-bold mb-5">Step 5: Connect automation so the system works while you sleep</h2>
            <p className="text-muted leading-relaxed mb-5">Design alone won't make your website sell overnight — you need the right tools connected to it. Once someone converts, the system should take over completely.</p>
            <img src={IMG.automation} alt="Email marketing automation workflow" className="w-full h-48 object-cover rounded-xl mb-5" loading="lazy"/>
            <div className="space-y-3">
              {[
                { step:'1', text:'Visitor converts — fills form or books a call', col:'bg-primary text-background' },
                { step:'2', text:'Automated confirmation email sent within seconds', col:'bg-cyan-400 text-background' },
                { step:'3', text:'Lead added to your CRM automatically with full context', col:'bg-teal-400 text-background' },
                { step:'4', text:'Personalised follow-up sequence begins over 3–5 days', col:'bg-emerald-400 text-background' },
                { step:'5', text:'You wake up to qualified, warm leads ready to talk', col:'bg-green-400 text-background' },
              ].map((row,i)=>(
                <div key={i} className="flex items-center gap-4 glass-panel p-4 rounded-xl bg-background/40">
                  <div className={`w-8 h-8 rounded-full ${row.col} font-bold text-sm flex items-center justify-center flex-shrink-0`}>{row.step}</div>
                  <p className="text-gray-300 text-sm">{row.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Conclusion */}
          <div className="glass-panel p-8 rounded-2xl border border-primary/20">
            <h2 className="text-2xl font-bold mb-4">The takeaway</h2>
            <p className="text-muted leading-relaxed mb-4">A website that sells while you sleep isn't magic — it's a system. Map the journey, build trust at every layer, design a funnel not a brochure, optimise for speed, and connect automation. Do all five and your website becomes your highest-performing team member — working 24 hours a day, 7 days a week.</p>
            <p className="text-gray-300 leading-relaxed">If you want us to audit your site against this framework, we offer a free 30-minute session where we walk through exactly what's missing and what it would take to fix it.</p>
          </div>
        </motion.article>

        <div className="flex items-center justify-between my-10 py-6 border-y border-white/5">
          <p className="text-muted text-sm">Found this useful? Share it.</p>
          <button onClick={share} className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 border border-primary/20 text-primary text-sm font-medium px-4 py-2 rounded-full transition-all">
            <ShareIcon size={14}/> {copied ? '✓ Copied!' : 'Copy link'}
          </button>
        </div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="glass-panel p-10 rounded-2xl text-center border border-primary/20 mb-16">
          <h3 className="text-2xl font-bold mb-3">Ready to build a website that sells 24/7?</h3>
          <p className="text-muted mb-6">Let's apply this framework to your business — starting with a free strategy call, no strings attached.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full transition-all glow-cyan hover:-translate-y-1">Book a Free Strategy Call <ArrowRightIcon size={18}/></Link>
        </motion.div>

        <h3 className="text-xl font-bold mb-5">More Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link to="/insights/ux-conversion" className="glass-panel p-6 rounded-2xl hover:-translate-y-1 transition-all group hover:border-primary/30">
            <span className="text-xs text-primary font-bold uppercase tracking-wider mb-2 block">Conversion</span>
            <h4 className="font-bold group-hover:text-primary transition-colors leading-snug">7 UX Changes That Will Double Your Conversion Rate</h4>
          </Link>
          <Link to="/insights/ux-mistakes" className="glass-panel p-6 rounded-2xl hover:-translate-y-1 transition-all group hover:border-primary/30">
            <span className="text-xs text-red-400 font-bold uppercase tracking-wider mb-2 block">UX Strategy</span>
            <h4 className="font-bold group-hover:text-primary transition-colors leading-snug">The 5 Most Expensive UX Mistakes Startups Make</h4>
          </Link>
        </div>
      </div>
    </div>
  );
}
