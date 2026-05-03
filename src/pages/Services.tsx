import React from 'react';
import { motion } from 'motion/react';
import { Monitor, Cpu, Camera, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const servicePillars = [
  {
    title: 'IT & Tech Support',
    icon: <Monitor className="w-8 h-8 text-blue-400" />,
    desc: 'Comprehensive technical support for businesses and home offices.',
    features: [
      'Computer setup & optimization',
      'Advanced network/WiFi configuration',
      'Printer & peripheral troubleshooting',
      'Software installation & license management',
      'Remote & on-site business tech help'
    ],
    for: 'Small businesses, home offices, non-tech owners needing peace of mind.',
    cta: 'Book a Tech Visit',
    color: 'border-blue-500/20 bg-blue-500/5'
  },
  {
    title: 'Digital Services',
    icon: <Cpu className="w-8 h-8 text-teal-400" />,
    desc: 'Building and optimizing your professional online presence.',
    features: [
      'Custom website design & setup',
      'Google Business Profile optimization',
      'Workflow & task automation setup',
      'Digital file organization & storage',
      'Local SEO & visibility audit'
    ],
    for: 'Local businesses wanting to compete in a digital-first world.',
    cta: 'Start Your Digital Setup',
    color: 'border-teal-500/20 bg-teal-500/5'
  },
  {
    title: 'Drone Media',
    icon: <Camera className="w-8 h-8 text-purple-400" />,
    desc: 'High-impact visual content from a unique perspective.',
    features: [
      '4K cinematic aerial video',
      'High-resolution property photos',
      'Business promo footage',
      'Event coverage from above',
      'Post-production & editing'
    ],
    for: 'Realtors, event planners, and brands wanting visual distinction.',
    cta: 'Request a Drone Quote',
    color: 'border-purple-500/20 bg-purple-500/5'
  },
  {
    title: 'Tech Tutoring',
    icon: <Users className="w-8 h-8 text-orange-400" />,
    desc: 'Personalized learning to master the devices you use daily.',
    features: [
      'Beginner-friendly computer basics',
      'Productivity tool walkthroughs',
      'Secure browsing & digital safety',
      'Mobile device mastery',
      'Tailored business tool training'
    ],
    for: 'Seniors, new owners, and anyone wanting more tech confidence.',
    cta: 'Book a Tutoring Session',
    color: 'border-orange-500/20 bg-orange-500/5'
  }
];

export default function Services() {
  return (
    <div className="pt-32 pb-24">
      {/* Hero */}
      <section className="px-4 mb-24">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
              Everything Your Business Needs to <span className="text-teal-400">Run on Technology</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              From fixing your printer to building your web presence — we handle the complexity so you can focus on growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pillars */}
      <section className="px-4">
        <div className="max-w-7xl mx-auto space-y-24">
          {servicePillars.map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`p-12 md:p-20 rounded-[3rem] border ${pillar.color} relative overflow-hidden group`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8">
                    {pillar.icon}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">{pillar.title}</h2>
                  <p className="text-lg text-slate-300 mb-10 leading-relaxed">
                    {pillar.desc}
                  </p>
                  
                  <div className="space-y-4 mb-12">
                    {pillar.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-slate-400 font-medium">
                        <CheckCircle2 className="w-5 h-5 text-teal-500" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="p-6 bg-white/5 rounded-2xl border border-white/5 mb-12">
                    <span className="text-xs font-bold uppercase tracking-widest text-teal-500 block mb-2 font-mono">Who it's for</span>
                    <p className="text-sm text-slate-400 leading-relaxed">{pillar.for}</p>
                  </div>

                  <Link
                    to="/contact"
                    className="bg-teal-500 hover:bg-teal-600 text-white px-10 py-4 rounded-full font-bold text-lg transition-all inline-flex items-center gap-2"
                  >
                    {pillar.cta}
                    <ArrowRight size={20} />
                  </Link>
                </div>

                <div className="hidden lg:block relative">
                   <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 p-12 flex items-center justify-center group-hover:rotate-3 transition-transform duration-500 overflow-hidden">
                      {/* Abstract decoration */}
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-teal-500/5 to-teal-500/10"></div>
                      <div className="relative z-10 opacity-30 group-hover:opacity-100 transition-opacity">
                         {React.cloneElement(pillar.icon as React.ReactElement, { className: 'w-48 h-48', style: { opacity: 0.5 } })}
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Uncertainty Section */}
      <section className="mt-32 px-4">
        <div className="max-w-4xl mx-auto text-center border border-white/10 rounded-[3rem] p-16 md:p-24 bg-slate-900/40">
           <h3 className="text-3xl md:text-4xl font-bold mb-6">Not sure what you need?</h3>
           <p className="text-lg text-slate-400 mb-10 leading-relaxed font-secondary">
             Technology can be overwhelming. We’re here to help you navigate it. Let's have a quick, no-pressure chat about your goals and find the right path forward.
           </p>
           <Link
             to="/contact"
             className="bg-white/10 hover:bg-white/20 text-white px-12 py-5 rounded-full font-bold text-xl transition-all"
           >
             Let’s Talk
           </Link>
        </div>
      </section>
    </div>
  );
}
