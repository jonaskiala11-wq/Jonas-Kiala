import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Monitor, Cpu, Users, ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    title: 'Precision Real Estate Shoot',
    category: 'Drone Media',
    desc: '4K drone footage for a 3-property luxury listing.',
    icon: <Camera className="w-5 h-5" />,
    image: 'https://images.unsplash.com/photo-1508614589041-895b9c39655d?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Local SEO Mastery',
    category: 'Digital',
    desc: 'Google Business setup — client went from 0 to 47 reviews in 60 days.',
    icon: <Cpu className="w-5 h-5" />,
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Retail POS Network',
    category: 'IT & Tech',
    desc: 'Complete technical infrastructure for a new boutique storefront.',
    icon: <Monitor className="w-5 h-5" />,
    image: 'https://images.unsplash.com/photo-1556742049-634566e945c-f?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Tech Mastery Sessions',
    category: 'Tutoring',
    desc: 'Empowering a local non-profit team with productivity tools.',
    icon: <Users className="w-5 h-5" />,
    image: 'https://images.unsplash.com/photo-1524178232363-1fb28f74b553?auto=format&fit=crop&q=80&w=800'
  }
];

const testimonials = [
  {
    quote: "KialaTech completely transformed how our business handles tech. We finally have a network that doesn't crash on us.",
    name: "Sarah Jenkins",
    role: "Local Business Owner"
  },
  {
    quote: "The drone footage they provided for our promotional video was top-tier. It gave us a cinematic look we couldn't get elsewhere.",
    name: "Mark T.",
    role: "Marketing Director"
  }
];

export default function Work() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'IT & Tech', 'Digital', 'Drone Media', 'Tutoring'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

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
              Real results for <span className="text-teal-400">real businesses.</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="px-4 mb-16">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4">
           {categories.map((cat) => (
             <button
               key={cat}
               onClick={() => setFilter(cat)}
               className={`px-8 py-3 rounded-full text-sm font-bold transition-all border ${
                 filter === cat 
                   ? 'bg-teal-500 text-white border-teal-500 shadow-lg shadow-teal-500/20' 
                   : 'bg-white/5 text-slate-400 border-white/10 hover:border-white/20'
               }`}
             >
               {cat}
             </button>
           ))}
        </div>
      </section>

      {/* Project Grid */}
      <section className="px-4 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, i) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative overflow-hidden rounded-[2.5rem] bg-slate-900 border border-white/10"
                >
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-10">
                    <div className="flex items-center gap-3 text-teal-500 mb-4">
                      {project.icon}
                      <span className="text-xs font-bold uppercase tracking-widest font-mono">{project.category}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                    <p className="text-slate-400 leading-relaxed mb-8">{project.desc}</p>
                    <div className="flex items-center gap-2 text-white font-bold group-hover:text-teal-400 transition-colors cursor-pointer">
                      View Project Details
                      <ExternalLink size={16} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 mb-32">
        <div className="max-w-4xl mx-auto space-y-8">
           {testimonials.map((t, i) => (
             <motion.div
               key={i}
               className="p-12 bg-white/5 rounded-[2.5rem] border border-white/10 relative"
             >
               <div className="text-4xl text-teal-500 font-serif absolute top-8 left-8 opacity-20">"</div>
               <p className="text-xl md:text-2xl text-slate-200 leading-relaxed italic relative z-10 mb-8">
                 {t.quote}
               </p>
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-teal-500/20 flex items-center justify-center font-bold text-teal-400">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-100">{t.name}</h4>
                    <p className="text-xs text-teal-500 uppercase tracking-widest font-mono">{t.role}</p>
                  </div>
               </div>
             </motion.div>
           ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 mb-24">
        <div className="max-w-4xl mx-auto text-center">
           <h2 className="text-4xl font-bold mb-10">Let's build something together.</h2>
           <Link
             to="/contact"
             className="bg-teal-500 hover:bg-teal-600 text-white px-12 py-5 rounded-full font-bold text-xl inline-flex items-center gap-2 transition-all shadow-xl shadow-teal-500/20"
           >
             Start Your Project
             <ArrowRight size={22} />
           </Link>
        </div>
      </section>
    </div>
  );
}
