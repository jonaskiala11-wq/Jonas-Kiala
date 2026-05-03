import { motion } from 'motion/react';
import { Target, Eye, ShieldCheck, Heart, ArrowRight, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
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
               Built to help businesses <span className="text-teal-400">grow through technology.</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="px-4 mb-32">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
               <h2 className="text-3xl font-bold mb-8">Our Story</h2>
               <div className="space-y-6 text-lg text-slate-400 leading-relaxed">
                  <p>
                    KialaTech started with a simple observation: small businesses and individuals were being left behind in the rapid digital shift. Technology was becoming more powerful, but also more complex to manage.
                  </p>
                  <p>
                    Founded with a passion for innovation and a deep-rooted commitment to local expertise, KialaTech was built to be the bridge. We believe that professional tech support and high-end digital services shouldn't just be for massive corporations.
                  </p>
                  <p className="font-bold text-slate-200 italic">
                    "We are locally rooted but globally ambitious."
                  </p>
               </div>
            </div>
            <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center p-12 overflow-hidden relative group">
               <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/10 to-transparent"></div>
               <div className="relative z-10 text-center">
                  <div className="text-8xl font-bold text-teal-400/50 mb-4 tracking-tighter transition-all group-hover:scale-110 duration-700">KT</div>
                  <div className="text-sm font-bold uppercase tracking-widest text-slate-500">Est. 2024</div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="px-4 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="p-12 bg-white/5 rounded-[2.5rem] border border-white/10 hover:border-teal-500/30 transition-all group">
                <div className="w-14 h-14 bg-teal-500/20 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                   <Target className="text-teal-400 w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
                <p className="text-lg text-slate-400 leading-relaxed">
                  To help businesses and individuals grow through reliable technology, automation, and digital solutions. We simplify the complex to unlock new opportunities.
                </p>
             </div>
             <div className="p-12 bg-white/5 rounded-[2.5rem] border border-white/10 hover:border-teal-500/30 transition-all group">
                <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                   <Eye className="text-blue-400 w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
                <p className="text-lg text-slate-400 leading-relaxed">
                  To build a globally recognized technology company focused on automation, financial technology, and digital innovation. We're building for the future.
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* The Difference */}
      <section className="px-4 mb-32 py-24 bg-slate-900/40 rounded-[3rem] mx-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
             <h2 className="text-4xl font-bold mb-6">The KialaTech Difference</h2>
             <p className="text-slate-400 max-w-2xl mx-auto">Why clients choose us over generic alternatives.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
             {[
               { icon: <ShieldCheck />, title: 'Real Security', desc: 'Secure-by-default setups for all digital assets.' },
               { icon: <Heart />, title: 'Human First', desc: 'Tech support that remembers there is a person at the other end.' },
               { icon: <Target />, title: 'Goal Oriented', desc: 'We don’t just fix things; we help you solve business problems.' },
               { icon: <Eye />, title: 'Agile & Fast', desc: 'Rapid response times for local and remote clients.' }
             ].map((item, i) => (
                <div key={i} className="text-center group">
                   <div className="w-12 h-12 text-teal-400 mx-auto mb-6 group-hover:scale-125 transition-transform">
                      {item.icon}
                   </div>
                   <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                   <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
             ))}
          </div>
        </div>
      </section>

      {/* Phase 2 Teaser */}
      <section className="px-4 mb-32">
         <div className="max-w-4xl mx-auto border border-teal-500/20 bg-teal-500/5 rounded-[3rem] p-16 md:p-24 overflow-hidden relative">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-teal-500/20 blur-[100px]"></div>
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-teal-500 mb-6 font-mono">Future Roadmap</h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-8">Where We're Going</h3>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed font-medium">
               KialaTech isn’t just a service company; it’s an incubator for digital innovation. In our next phase, we’re expanding into custom automation platforms and financial technology integrations to serve our global client base even better.
            </p>
         </div>
      </section>

      {/* Solo Team / Bio */}
      <section className="px-4 mb-24">
         <div className="max-w-7xl mx-auto">
            <div className="bg-slate-950 border border-white/10 rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row gap-16 items-center">
               <div className="w-64 h-64 shrink-0 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center p-8">
                  <div className="w-full h-full bg-teal-500/20 rounded-2xl flex items-center justify-center">
                     <Users className="w-16 h-16 text-teal-400/50" />
                  </div>
               </div>
               <div>
                  <h3 className="text-3xl font-bold mb-2">Our Founder</h3>
                  <p className="text-teal-500 font-bold mb-6 uppercase tracking-widest text-xs font-mono">Visionary & Tech Lead</p>
                  <p className="text-lg text-slate-400 leading-relaxed mb-10">
                    Driven by the conviction that technology should be an equalizer, not a barrier. With expertise across digital services, hardware infrastructure, and media, the vision is to build KialaTech into a global leader in innovation.
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-teal-400 font-bold hover:gap-4 transition-all"
                  >
                    Work with KialaTech
                    <ArrowRight size={20} />
                  </Link>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
