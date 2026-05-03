import { Link } from 'react-router-dom';
import { Rocket, Mail, Phone, MapPin, Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900/50 backdrop-blur-md border-t border-slate-800 pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-tr from-[#1D9E75] to-[#3b82f6] rounded-lg items-center justify-center font-bold text-xl flex">
                K
              </div>
              <span className="text-xl font-bold tracking-tight uppercase italic text-white">
                Kiala<span className="text-[#1D9E75]">Tech</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Smart technology solutions for businesses and creators. Built for where you are now and where you're going.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-4">Quick Links</span>
              <ul className="space-y-3">
                {['Home', 'Services', 'Work', 'Pricing', 'About', 'Blog'].map((item) => (
                  <li key={item}>
                    <Link to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="text-slate-300 hover:text-[#1D9E75] text-sm transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex flex-col md:col-span-2">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-4">Core Focus</span>
              <div className="grid grid-cols-1 gap-4">
                <div className="flex flex-col">
                  <span className="text-sm text-slate-200 font-bold uppercase tracking-tight">IT Support</span>
                  <span className="text-xs text-slate-400">99.9% Uptime Goal</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-slate-200 font-bold uppercase tracking-tight">Digital Setup</span>
                  <span className="text-xs text-slate-400">Rank #1 Sooner</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-slate-200 font-bold uppercase tracking-tight">Drone Media</span>
                  <span className="text-xs text-slate-400">4K UHD Licensed</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col">
               <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-4">Connect</span>
               <ul className="space-y-3">
                  <li><a href="#" className="text-slate-300 hover:text-[#1D9E75] text-sm transition-colors">Twitter</a></li>
                  <li><a href="#" className="text-slate-300 hover:text-[#1D9E75] text-sm transition-colors">LinkedIn</a></li>
                  <li><a href="#" className="text-slate-300 hover:text-[#1D9E75] text-sm transition-colors">Instagram</a></li>
               </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-slate-500 text-[10px] sm:text-xs font-bold tracking-widest uppercase">
          <p>© {currentYear} KialaTech — Technology for the ambitious.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
