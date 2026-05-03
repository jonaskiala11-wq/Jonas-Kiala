import { motion } from 'motion/react';
import { CheckCircle2, HelpCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const pricingData = [
  {
    title: 'IT & Tech Support',
    plans: [
      { name: 'One-Time Visit', price: '$99+', features: ['Single issue resolution', 'System health check', '1-hour support', 'Hardware assessment'] },
      { name: 'Monthly Retainer', price: '$249/mo', features: ['Priority support', '24/7 monitoring', 'Security updates', '4 hours included/mo'] }
    ]
  },
  {
    title: 'Digital Services',
    plans: [
      { name: 'Starter Setup', price: '$499', features: ['Google Business optimization', 'Local SEO audit', 'Basic automation', 'Business email setup'] },
      { name: 'Growth Pack', price: '$1499+', features: ['Custom website', 'Advanced automation', 'Market optimization', 'Content strategy'] }
    ]
  }
];

const simplePlans = [
  { title: 'Drone Media', plans: [{ name: 'Half Day', price: '$350' }, { name: 'Full Day', price: '$650' }, { name: 'Full Edit Pack', price: '$899' }] },
  { title: 'Tech Tutoring', plans: [{ name: 'Per Hour', price: '$60' }, { name: '4-Session Pack', price: '$200' }, { name: 'Monthly Plan', price: '$350' }] }
];

const faqs = [
  { q: "Do you offer payment plans?", a: "Yes, for larger digital and IT projects we offer flexible milestone-based payments." },
  { q: "What if I don't know what I need?", a: "We offer a free 15-minute consultation to assess your needs and recommend the right package." },
  { q: "Are prices negotiable for nonprofits?", a: "Absolutely. We love supporting organizations that give back. Reach out for special rates." }
];

export default function Pricing() {
  return (
    <div className="pt-32 pb-24">
      {/* Hero */}
      <section className="px-4 mb-24 text-center">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
              Simple, honest pricing for <span className="text-teal-400">every stage.</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Main Pricing */}
      <section className="px-4 mb-32">
        <div className="max-w-7xl mx-auto space-y-24">
          {pricingData.map((category, i) => (
             <div key={i}>
                <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-teal-500 mb-12 font-mono text-center">{category.title}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   {category.plans.map((plan, idx) => (
                      <div key={idx} className="p-12 bg-slate-900/40 rounded-3xl border border-slate-800 hover:border-[#1D9E75]/30 transition-all flex flex-col justify-between h-full group">
                         <div>
                            <h3 className="text-2xl font-bold mb-2 group-hover:text-white transition-colors">{plan.name}</h3>
                            <div className="text-4xl font-bold text-white mb-8 group-hover:text-[#1D9E75] transition-colors">{plan.price}</div>
                            <ul className="space-y-4 mb-8">
                               {plan.features.map((f, fIdx) => (
                                  <li key={fIdx} className="flex items-center gap-3 text-slate-400 text-sm">
                                     <CheckCircle2 size={18} className="text-[#1D9E75]" />
                                     {f}
                                  </li>
                               ))}
                            </ul>
                         </div>
                         <Link to="/contact" className="w-full text-center py-4 rounded-xl bg-slate-800 hover:bg-[#1D9E75] text-white font-bold transition-all uppercase tracking-widest text-xs">
                            Select {plan.name}
                         </Link>
                      </div>
                   ))}
                </div>
             </div>
          ))}
        </div>
      </section>

      {/* Simple Pricing Grid */}
      <section className="px-4 mb-32">
         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
            {simplePlans.map((cat, i) => (
               <div key={i} className="p-10 md:p-16 border border-white/10 rounded-[3rem] bg-slate-900/50">
                  <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-teal-500 mb-10 font-mono">{cat.title}</h3>
                  <div className="space-y-6">
                     {cat.plans.map((p, idx) => (
                        <div key={idx} className="flex justify-between items-center pb-6 border-b border-white/5">
                           <span className="text-lg font-bold text-slate-200">{p.name}</span>
                           <span className="text-xl font-bold text-teal-400">{p.price}</span>
                        </div>
                     ))}
                  </div>
                  <Link to="/contact" className="mt-10 inline-flex items-center gap-2 text-teal-400 font-bold hover:gap-4 transition-all">
                     View More Details
                     <ArrowRight size={18} />
                  </Link>
               </div>
            ))}
         </div>
      </section>

      {/* FAQ */}
      <section className="px-4 mb-32">
         <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
            <div className="space-y-6">
               {faqs.map((faq, i) => (
                  <div key={i} className="p-8 bg-white/5 rounded-3xl border border-white/10">
                     <div className="flex items-start gap-4">
                        <HelpCircle className="text-teal-500 shrink-0 mt-1" />
                        <div>
                           <h4 className="text-lg font-bold mb-3">{faq.q}</h4>
                           <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="px-4 mb-24">
         <div className="max-w-4xl mx-auto text-center border border-teal-500/20 bg-teal-500/5 rounded-[3rem] p-16 md:p-24 overflow-hidden relative">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Not sure which plan fits?</h2>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed font-medium">
               Let’s find the right solution for your specific situation. Book a free 15-minute call today.
            </p>
            <Link
              to="/contact"
              className="bg-teal-500 hover:bg-teal-600 text-white px-12 py-5 rounded-full font-bold text-xl inline-flex items-center gap-2 transition-all shadow-xl shadow-teal-500/20"
            >
              Book My Call
            </Link>
         </div>
      </section>
    </div>
  );
}
