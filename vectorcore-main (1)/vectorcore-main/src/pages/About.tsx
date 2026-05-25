import React from 'react';
import { motion } from 'framer-motion';
import { TargetIcon, HeartIcon, ZapIcon, ShieldIcon } from 'lucide-react';
export function About() {
  return (
    <div className="pt-32 pb-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 mb-32 text-center">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="inline-block mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-medium text-primary">
          
          Our Story
        </motion.div>
        <motion.h1
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.1
          }}
          className="text-5xl md:text-7xl font-bold mb-8">
          
          Driven by <span className="text-gradient">vision</span>.<br />
          Built for scale.
        </motion.h1>
        <motion.p
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.2
          }}
          className="text-xl text-muted max-w-3xl mx-auto leading-relaxed">
          
          Vector Core was founded on a simple premise: agencies are too slow,
          and freelancers are too risky. We built a hybrid model that combines
          the reliability of an agency with the speed and agility of a startup.
        </motion.p>
      </section>

      {/* Image/Stats Grid */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{
              opacity: 0,
              x: -20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            className="h-96 rounded-3xl bg-gradient-to-br from-surface to-surfaceHover border border-white/5 relative overflow-hidden flex items-center justify-center">
            
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center opacity-40 mix-blend-luminosity" />
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
            <h3 className="relative z-10 text-3xl font-bold text-white text-center px-8">
              "Design is not just what it looks like. Design is how it works."
            </h3>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            {[
            {
              stat: '50+',
              label: 'Projects Delivered'
            },
            {
              stat: '99%',
              label: 'Client Satisfaction'
            },
            {
              stat: '12',
              label: 'Awards Won'
            },
            {
              stat: '24/7',
              label: 'Global Support'
            }].
            map((item, i) =>
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                scale: 0.9
              }}
              whileInView={{
                opacity: 1,
                scale: 1
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: i * 0.1
              }}
              className="glass-panel rounded-3xl p-8 flex flex-col justify-center items-center text-center">
              
                <div className="text-4xl md:text-5xl font-display font-bold text-primary mb-2">
                  {item.stat}
                </div>
                <div className="text-sm text-muted font-medium uppercase tracking-wider">
                  {item.label}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Core Values</h2>
          <p className="text-muted text-lg">
            The principles that guide every pixel we push and line of code we
            write.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
          {
            icon: TargetIcon,
            title: 'Results First',
            desc: "We don't just make things look pretty. We design for conversion, retention, and growth."
          },
          {
            icon: ZapIcon,
            title: 'Move Fast',
            desc: 'In the digital world, speed is a feature. We iterate quickly without sacrificing quality.'
          },
          {
            icon: HeartIcon,
            title: 'Radical Empathy',
            desc: 'We put ourselves in the shoes of your users to build products they actually want to use.'
          },
          {
            icon: ShieldIcon,
            title: 'No BS',
            desc: 'Transparent communication, honest feedback, and realistic timelines. Always.'
          }].
          map((value, i) =>
          <motion.div
            key={i}
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: i * 0.1
            }}
            className="glass-panel p-8 rounded-2xl">
            
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                <value.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">{value.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{value.desc}</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Difference */}
      <section className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-8">What makes us different?</h2>
        <div className="prose prose-invert prose-lg mx-auto text-muted">
          <p className="mb-6">
            Traditional agencies are bloated. You pay for their fancy offices,
            account managers, and overhead. Freelancers are affordable, but they
            often lack the bandwidth or diverse skill set needed for complex
            projects.
          </p>
          <p className="mb-6">
            <strong>Vector Core is different.</strong> We operate as a lean,
            senior-only collective. When you work with us, you're communicating
            directly with the people doing the work. We leverage AI tools to
            automate the mundane, allowing us to focus 100% of our human energy
            on creative problem-solving and strategic thinking.
          </p>
          <p>The result? Enterprise-grade quality at startup speed.</p>
        </div>
      </section>
    </div>);

}