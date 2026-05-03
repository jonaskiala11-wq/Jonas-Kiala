import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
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
              Let's talk <span className="text-teal-400">tech.</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Ready to start your digital transformation? Reach out and we'll get back to you within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Contact */}
      <section className="px-4 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <div className="p-8 md:p-12 bg-white/5 rounded-[2.5rem] border border-white/10 shadow-2xl">
               <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-4 font-mono">Full Name</label>
                        <input 
                          type="text" 
                          placeholder="John Doe" 
                          className="w-full bg-slate-950 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-teal-500 transition-all font-medium"
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-4 font-mono">Email Address</label>
                        <input 
                          type="email" 
                          placeholder="john@example.com" 
                          className="w-full bg-slate-950 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-teal-500 transition-all font-medium"
                        />
                     </div>
                  </div>
                  
                  <div className="space-y-2">
                     <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-4 font-mono">Service Interested In</label>
                     <select className="w-full bg-slate-950 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-teal-500 transition-all font-medium appearance-none cursor-pointer">
                        <option>IT & Tech Support</option>
                        <option>Digital Services</option>
                        <option>Drone Media</option>
                        <option>Tech Tutoring</option>
                        <option>Not Sure / Other</option>
                     </select>
                  </div>

                  <div className="space-y-2">
                     <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-4 font-mono">Your Message</label>
                     <textarea 
                        rows={5} 
                        placeholder="Tell us about your project or situation..." 
                        className="w-full bg-slate-950 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-teal-500 transition-all font-medium resize-none"
                     ></textarea>
                  </div>

                  <button className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold py-5 rounded-2xl transition-all shadow-xl shadow-teal-500/20 flex items-center justify-center gap-3 group">
                     Send My Message
                     <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
               </form>
            </div>

            {/* Info */}
            <div className="flex flex-col justify-between py-8">
               <div className="space-y-12">
                  <div>
                     <h3 className="text-2xl font-bold mb-8">Alternative Contact Options</h3>
                     <div className="space-y-8">
                        <a href="mailto:hello@kialatech.com" className="flex items-center gap-6 group">
                           <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-teal-500/20 transition-all">
                              <Mail className="text-teal-400 w-6 h-6" />
                           </div>
                           <div>
                              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono mb-1">Email Us</p>
                              <p className="text-lg font-bold text-slate-200">hello@kialatech.com</p>
                           </div>
                        </a>
                        <a href="tel:+15551234567" className="flex items-center gap-6 group">
                           <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-teal-500/20 transition-all">
                              <Phone className="text-teal-400 w-6 h-6" />
                           </div>
                           <div>
                              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono mb-1">Call Us</p>
                              <p className="text-lg font-bold text-slate-200">+1 (555) 123-4567</p>
                           </div>
                        </a>
                        <a href="#" className="flex items-center gap-6 group">
                           <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-teal-500/20 transition-all">
                              <MessageCircle className="text-teal-400 w-6 h-6" />
                           </div>
                           <div>
                              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono mb-1">WhatsApp</p>
                              <p className="text-lg font-bold text-slate-200">Chat with us</p>
                           </div>
                        </a>
                     </div>
                  </div>

                  <div>
                     <h3 className="text-2xl font-bold mb-6">Service Area</h3>
                     <div className="flex items-center gap-4 text-slate-400 bg-white/5 p-6 rounded-2xl border border-white/5">
                        <MapPin className="text-teal-500 shrink-0" />
                        <p className="text-sm">Serving clients locally with on-site visits and globally via remote support.</p>
                     </div>
                  </div>
               </div>

               <div className="mt-12 p-8 bg-teal-500/5 border border-teal-500/20 rounded-2xl">
                  <p className="text-sm font-medium text-slate-300">
                     <span className="text-teal-400 font-bold">Expectation:</span> We typically respond within 24 hours on business days to all inquiries.
                  </p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="px-4 mb-24">
         <div className="max-w-7xl mx-auto aspect-[21/9] rounded-[3rem] bg-slate-900 border border-white/10 flex items-center justify-center overflow-hidden grayscale relative group">
            <div className="absolute inset-0 bg-slate-800/50 flex items-center justify-center">
                <MapPin className="text-teal-500/20 w-32 h-32 group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="relative z-10 text-center">
               <span className="text-xs font-bold uppercase tracking-[0.4em] text-slate-500 font-mono">Service Area Map</span>
            </div>
         </div>
      </section>
    </div>
  );
}
