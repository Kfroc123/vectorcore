import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckIcon, ArrowRightIcon, HelpCircleIcon } from 'lucide-react';
const plans = [
{
  name: 'Starter',
  price: '$100–$300',
  description:
  'Perfect for small tasks, quick fixes, and minor design updates.',
  features: [
  'Single page design/dev',
  'UI/UX audits',
  'Bug fixes & optimization',
  'Simple logo design',
  '2-3 days delivery',
  '1 revision round'],

  cta: 'Get Started',
  popular: false
},
{
  name: 'Growth',
  price: '$300–$800',
  description:
  'Ideal for startups needing full landing pages or app designs.',
  features: [
  'Full landing page design & dev',
  'Multi-page UI/UX design',
  'Basic motion graphics',
  'Brand identity package',
  '1-2 weeks delivery',
  'Unlimited revisions (design)',
  'Priority support'],

  cta: 'Choose Growth',
  popular: true
},
{
  name: 'Premium',
  price: 'Custom',
  description:
  'For established companies needing complex, scalable solutions.',
  features: [
  'Complex web applications',
  'Full-stack development',
  'Advanced AI integrations',
  'Complete brand overhaul',
  'Custom timeline',
  'Dedicated project manager',
  'Ongoing maintenance'],

  cta: 'Contact Us',
  popular: false
}];

export function Pricing() {
  return (
    <div className="pt-32 pb-20">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 mb-20 text-center">
        <motion.h1
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="text-5xl md:text-7xl font-bold mb-6">
          
          Simple, transparent <span className="text-gradient">pricing</span>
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
            delay: 0.1
          }}
          className="text-xl text-muted max-w-2xl mx-auto">
          
          No hidden fees, no surprise charges. Choose the tier that fits your
          project scope.
        </motion.p>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) =>
          <motion.div
            key={plan.name}
            initial={{
              opacity: 0,
              y: 40
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: index * 0.1
            }}
            className={`relative rounded-3xl p-8 ${plan.popular ? 'bg-surface border-2 border-primary shadow-[0_0_30px_rgba(59,130,246,0.15)] md:-translate-y-4' : 'glass-panel'}`}>
            
              {plan.popular &&
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-background font-bold px-4 py-1 rounded-full text-sm font-bold tracking-wide uppercase">
                  Most Popular
                </div>
            }

              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-muted text-sm h-10">{plan.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.price !== 'Custom' &&
              <span className="text-muted">/project</span>
              }
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) =>
              <li key={i} className="flex items-start gap-3">
                    <CheckIcon
                  size={20}
                  className="text-primary flex-shrink-0 mt-0.5" />
                
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
              )}
              </ul>

              <Link
              to="/contact"
              className={`block w-full text-center py-4 rounded-xl font-medium transition-all ${plan.popular ? 'bg-primary hover:bg-accent text-background font-bold' : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'}`}>
              
                {plan.cta}
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {[
          {
            q: 'Do you require a deposit?',
            a: 'Yes, we typically require a 50% deposit upfront to secure your spot in our schedule, with the remaining 50% due upon project completion.'
          },
          {
            q: 'What if I need ongoing support?',
            a: 'We offer monthly retainer packages for clients who need continuous design, development, or maintenance support after launch.'
          },
          {
            q: 'How do revisions work?',
            a: 'For Growth and Premium tiers, we offer unlimited revisions during the design phase. Once development begins, structural changes may incur additional costs.'
          },
          {
            q: 'Do you work with equity?',
            a: "In very rare cases for early-stage startups with exceptional promise, we may consider a cash + equity hybrid model. Let's chat about it."
          }].
          map((faq, i) =>
          <div key={i} className="glass-panel p-6 rounded-2xl">
              <h4 className="text-lg font-bold mb-2 flex items-center gap-2">
                <HelpCircleIcon size={20} className="text-primary" />
                {faq.q}
              </h4>
              <p className="text-muted pl-7">{faq.a}</p>
            </div>
          )}
        </div>
      </section>
    </div>);

}