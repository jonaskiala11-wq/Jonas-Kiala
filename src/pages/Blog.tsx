import { motion } from 'motion/react';
import { Calendar, User, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const posts = [
  {
    title: '5 signs your small business needs IT support',
    category: 'IT & Tech',
    date: 'May 10, 2025',
    readTime: '6 min read',
    desc: 'Don’t wait for a crash to realize you need a technician. Learn the early warning signs.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Why every local business needs Google Business in 2025',
    category: 'Digital',
    date: 'Apr 28, 2025',
    readTime: '4 min read',
    desc: 'If you aren’t on the map, you don’t exist to local searchers. Here is how to fix it.',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800'
  }
];

export default function Blog() {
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
              Tech insights for <span className="text-teal-400">the ambitious.</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Resources, guides, and updates to help you navigate the digital landscape.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="px-4 mb-32">
        <div className="max-w-7xl mx-auto">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {posts.map((post, i) => (
                <article key={i} className="group cursor-pointer">
                   <div className="aspect-[16/9] rounded-[2.5rem] overflow-hidden border border-white/10 mb-8 bg-slate-900">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                        referrerPolicy="no-referrer"
                      />
                   </div>
                   <div className="flex items-center gap-4 mb-6">
                      <span className="px-4 py-1 rounded-full bg-teal-500/10 text-teal-400 text-xs font-bold uppercase tracking-widest font-mono border border-teal-500/20">
                         {post.category}
                      </span>
                      <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
                         <Calendar size={12} />
                         {post.date}
                      </div>
                      <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
                         <Clock size={12} />
                         {post.readTime}
                      </div>
                   </div>
                   <h2 className="text-3xl font-bold mb-4 group-hover:text-teal-400 transition-colors leading-tight">
                      {post.title}
                   </h2>
                   <p className="text-slate-400 leading-relaxed mb-8">
                      {post.desc}
                   </p>
                   <Link to="#" className="inline-flex items-center gap-2 text-white font-bold group-hover:gap-4 transition-all uppercase tracking-widest text-[10px]">
                      Read Full Article
                      <ArrowRight size={14} className="text-teal-500" />
                   </Link>
                </article>
              ))}
           </div>
        </div>
      </section>

      {/* Topics */}
      <section className="px-4 mb-32 py-24 bg-slate-900/40 rounded-[3rem] mx-4">
         <div className="max-w-7xl mx-auto">
            <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-teal-500 mb-12 font-mono text-center">Topics we cover</h3>
            <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
               {['IT & Tech', 'Digital Marketing', 'Drone Media', 'Business Automation', 'Cyber Security', 'Productivity', 'Tutoring', 'Future Trends'].map((topic) => (
                  <span key={topic} className="px-8 py-3 rounded-full border border-white/10 text-slate-300 font-medium hover:bg-white/5 transition-all cursor-default">
                    {topic}
                  </span>
               ))}
            </div>
         </div>
      </section>

      {/* Newsletter */}
      <section className="px-4 mb-24">
         <div className="max-w-4xl mx-auto text-center border border-teal-500/20 bg-teal-500/5 rounded-[3rem] p-16 md:p-24 overflow-hidden relative">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Stay ahead of the curve.</h2>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed max-w-2xl mx-auto">
               Get tech insights and digital growth strategies delivered to your inbox once a month.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
               <input 
                 type="email" 
                 placeholder="Your Email Address" 
                 className="flex-grow bg-slate-950 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-teal-500 transition-all font-medium text-white"
               />
               <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 rounded-full font-bold transition-all shadow-xl shadow-teal-500/20 shrink-0">
                 Subscribe
               </button>
            </form>
         </div>
      </section>
    </div>
  );
}
