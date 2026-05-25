import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { LinkedinIcon, TwitterIcon, InstagramIcon } from 'lucide-react';

const team = [
  { name: 'Alex Morrison', role: 'Creative Director', specialty: 'Brand Strategy & Identity', color: 'from-blue-600 to-cyan-400', initials: 'AM', socials: { linkedin: '#', twitter: '#' } },
  { name: 'Priya Sharma', role: 'Lead UI/UX Designer', specialty: 'Product Design & Research', color: 'from-violet-600 to-purple-400', initials: 'PS', socials: { linkedin: '#', twitter: '#' } },
  { name: 'David Okafor', role: 'Motion Director', specialty: '3D & Animation', color: 'from-emerald-500 to-teal-400', initials: 'DO', socials: { linkedin: '#', instagram: '#' } },
  { name: 'Sarah Kim', role: 'Full-Stack Developer', specialty: 'React, Next.js & APIs', color: 'from-pink-500 to-rose-400', initials: 'SK', socials: { linkedin: '#', twitter: '#' } },
  { name: 'James Liu', role: 'Graphic Designer', specialty: 'Print, Packaging & Brand', color: 'from-amber-500 to-yellow-400', initials: 'JL', socials: { linkedin: '#', instagram: '#' } },
  { name: 'Amara Osei', role: 'AI Engineer', specialty: 'LLMs, RAG & Automation', color: 'from-indigo-500 to-blue-400', initials: 'AO', socials: { linkedin: '#', twitter: '#' } },
  { name: 'Marcus Webb', role: 'Brand Strategist', specialty: 'Positioning & Messaging', color: 'from-orange-500 to-red-400', initials: 'MW', socials: { linkedin: '#', twitter: '#' } },
  { name: 'Luna Chen', role: 'UX Researcher', specialty: 'User Testing & Insights', color: 'from-teal-500 to-cyan-400', initials: 'LC', socials: { linkedin: '#', instagram: '#' } },
];

// Duplicate for seamless loop
const teamLoop = [...team, ...team];

export function TeamSlider() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="py-32 bg-surface border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block mb-4 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-medium text-primary"
        >
          The Team
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Meet the people behind <span className="text-gradient">the magic</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-muted text-lg max-w-2xl mx-auto"
        >
          Senior specialists across design, development, motion, and AI — all working together on your project.
        </motion.p>
      </div>

      {/* Slider Track */}
      <div
        className="relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Fade edges */}
        <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-surface to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none" />

        <div
          className="flex gap-6"
          style={{
            animation: isPaused ? 'none' : 'team-slide 40s linear infinite',
            width: 'max-content',
          }}
        >
          {teamLoop.map((member, i) => (
            <div
              key={i}
              className="w-72 flex-shrink-0 glass-panel rounded-2xl p-8 bg-background/50 group hover:-translate-y-2 transition-transform duration-300 cursor-default"
            >
              {/* Avatar */}
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white text-2xl font-bold font-display mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {member.initials}
              </div>

              {/* Info */}
              <h3 className="text-xl font-bold mb-1">{member.name}</h3>
              <p className="text-primary text-sm font-medium mb-2">{member.role}</p>
              <p className="text-muted text-sm mb-6">{member.specialty}</p>

              {/* Social links */}
              <div className="flex gap-3">
                {member.socials.linkedin && (
                  <a href={member.socials.linkedin} className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-white hover:border-primary transition-colors">
                    <LinkedinIcon size={14} />
                  </a>
                )}
                {member.socials.twitter && (
                  <a href={member.socials.twitter} className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-white hover:border-primary transition-colors">
                    <TwitterIcon size={14} />
                  </a>
                )}
                {member.socials.instagram && (
                  <a href={member.socials.instagram} className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-white hover:border-primary transition-colors">
                    <InstagramIcon size={14} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center text-muted text-sm mt-8"
      >
        Hover to pause • 8 senior specialists ready for your project
      </motion.p>
    </section>
  );
}
