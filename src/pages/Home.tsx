import { motion } from 'motion/react';
import { Rocket, Shield, Zap, Monitor, Cpu, Camera, Users, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'IT & Tech Support',
    desc: 'From fixing your printer to high-end network architecture.',
    icon: <Monitor className="w-6 h-6" />,
    color: 'bg-blue-500/10 text-blue-400 border-blue-500/20'
  },
  {
    title: 'Digital Services',
    desc: 'Web development, Google Business, and automation.',
    icon: <Cpu className="w-6 h-6" />,
    color: 'bg-teal-500/10 text-teal-400 border-teal-500/20'
  },
  {
    title: 'Drone Media',
    desc: 'Stunning 4K aerial footage and business promos.',
    icon: <Camera className="w-6 h-6" />,
    color: 'bg-purple-500/10 text-purple-400 border-purple-500/20'
  },
  {
    title: 'Tech Tutoring',
    desc: 'Learn the tools you need to stay ahead of the curve.',
    icon: <Users className="w-6 h-6" />,
    color: 'bg-orange-500/10 text-orange-400 border-orange-500/20'
  }
];

const stats = [
  { label: 'IT Support', icon: <Monitor size={18} /> },
  { label: 'Web Setup', icon: <Cpu size={18} /> },
  { label: 'Drone Media', icon: <Camera size={18} /> },
  { label: 'Automation', icon: <Zap size={18} /> },
  { label: 'Tech Tutoring', icon: <Users size={18} /> }
];

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden px-10">
        <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800/50 border border-slate-700 rounded-full text-[10px] tracking-[0.2em] font-bold text-[#1D9E75] uppercase self-start">
                <span className="w-2 h-2 rounded-full bg-[#1D9E75] animate-pulse"></span>
                Global Ambition • Local Expertise
              </div>
              <h1 className="text-6xl md:text-7xl font-bold leading-[1.05] tracking-tight">
                Smart Technology <br/> 
                <span className="text-gradient">Solutions</span> <br/>
                for Creators.
              </h1>
              <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-lg font-medium">
                IT support, digital services, drone media, and tech tutoring — built for where you are now and where you're going.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/services"
                  className="px-8 py-4 bg-[#1D9E75] text-white rounded-xl font-bold shadow-lg shadow-[#1D9E75]/20 hover:scale-[1.02] transition-transform text-center"
                >
                  See Our Services
                </Link>
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-transparent border border-slate-700 rounded-xl font-bold hover:bg-slate-800 transition-colors text-center"
                >
                  Get a Consultation
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Grid Layout of services on hero */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="group p-6 bg-slate-900/40 border border-slate-800 rounded-2xl hover:border-[#1D9E75]/50 transition-all cursor-pointer shadow-xl"
              >
                <div className="w-12 h-12 mb-4 rounded-xl bg-slate-800 flex items-center justify-center text-[#1D9E75] group-hover:bg-[#1D9E75] group-hover:text-white transition-all">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 border-y border-slate-800 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-2 text-slate-300 font-semibold uppercase tracking-widest text-[10px] sm:text-xs">
                <span className="text-teal-500">{stat.icon}</span>
                {stat.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-24 px-4 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-teal-500 mb-6 font-mono">Who We Are</h2>
              <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Empowering the Ambitious with Modern Tech
              </h3>
              <p className="text-lg text-slate-400 mb-6 leading-relaxed">
                KialaTech serves small businesses and visionary creators who need reliable, scalable, and modern digital infrastructure. We bridge the gap between complex tech and real-world business needs.
              </p>
              <p className="text-lg text-slate-400 leading-relaxed font-medium">
                Whether you're fixing a local network or building a global digital brand, we provide the tools and expertise to make it happen. We're not just a service provider; we're your technology partner.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               <div className="p-8 bg-white/5 rounded-2xl border border-white/10 hover:border-teal-500/50 transition-colors">
                  <Shield className="text-teal-400 w-10 h-10 mb-6" />
                  <h4 className="text-xl font-bold mb-2">Secure</h4>
                  <p className="text-slate-400 text-sm">Security-first approach to all our IT and digital setups.</p>
               </div>
               <div className="p-8 bg-white/5 rounded-2xl border border-white/10 hover:border-teal-500/50 transition-colors mt-8 md:mt-0">
                  <Zap className="text-teal-400 w-10 h-10 mb-6" />
                  <h4 className="text-xl font-bold mb-2">Fast</h4>
                  <p className="text-slate-400 text-sm">Rapid response times and performance-optimized solutions.</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="py-24 px-10 bg-slate-900/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-4 mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800/50 border border-slate-700 rounded-full text-[10px] tracking-[0.2em] font-bold text-[#1D9E75] uppercase self-start">
               Service Pillars
            </div>
            <h3 className="text-4xl md:text-5xl font-bold tracking-tight">Services designed to scale.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="group p-8 bg-slate-900/40 border border-slate-800 rounded-2xl hover:border-[#1D9E75]/30 transition-all shadow-xl"
              >
                <div className="w-12 h-12 mb-6 rounded-xl bg-slate-800 flex items-center justify-center text-[#1D9E75] group-hover:bg-[#1D9E75] group-hover:text-white transition-all">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                  {service.desc}
                </p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1D9E75] hover:text-white transition-colors"
                >
                  Explore
                  <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why KialaTech */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-teal-500/10 to-blue-500/10 rounded-[3rem] p-12 md:p-20 border border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center group">
                 <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform">
                   <Users className="text-teal-400 w-8 h-8" />
                 </div>
                 <h4 className="text-xl font-bold mb-4">Local Expertise</h4>
                 <p className="text-slate-400 text-sm">Deeply rooted in the community with a pulse on local business needs.</p>
              </div>
              <div className="text-center group">
                 <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform">
                   <Monitor className="text-teal-400 w-8 h-8" />
                 </div>
                 <h4 className="text-xl font-bold mb-4">Modern Tools</h4>
                 <p className="text-slate-400 text-sm">We use the latest tech stack and automation to give you an unfair advantage.</p>
              </div>
              <div className="text-center group">
                 <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform">
                   <Zap className="text-teal-400 w-8 h-8" />
                 </div>
                 <h4 className="text-xl font-bold mb-4">Scalable Solutions</h4>
                 <p className="text-slate-400 text-sm">Our setups grow with your business, from day one to global expansion.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results / Social Proof */}
      <section className="py-24 px-4 bg-slate-950">
        <div className="max-w-7xl mx-auto text-center">
           <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-10">
              <Star className="text-yellow-500 fill-yellow-500 w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-widest text-slate-300">5-Star Rated Locally</span>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { count: '50+', label: 'Clients Helped' },
                { count: '100+', label: 'Projects Completed' },
                { count: '24/7', label: 'Support Available' }
              ].map((stat, i) => (
                <div key={i} className="p-8">
                   <div className="text-6xl font-bold text-white mb-2">{stat.count}</div>
                   <div className="text-teal-500 uppercase font-mono tracking-widest font-bold">{stat.label}</div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto text-center bg-teal-500 rounded-[3rem] p-16 md:p-24 shadow-2xl shadow-teal-500/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-700"></div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-10 relative z-10">Ready to work smarter?</h2>
          <Link
            to="/contact"
            className="bg-slate-950 text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-slate-900 transition-all inline-block relative z-10"
          >
            Book a Free Call
          </Link>
        </div>
      </section>
    </div>
  );
}
