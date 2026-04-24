import { Link } from "react-router-dom";
import { Menu, User, Bell, Search, Laptop2 } from "lucide-react";

interface NavbarProps {
  onToggleSidebar: () => void;
}

export default function Navbar({ onToggleSidebar }: NavbarProps) {
  return (
    <nav className="h-16 bg-[#1E293B] border-b border-slate-800 fixed top-0 w-full z-50 flex items-center justify-between px-6 shadow-lg">
      <div className="flex items-center gap-6">
        <button 
          onClick={onToggleSidebar}
          className="p-2 hover:bg-slate-700/50 rounded-xl transition-colors text-slate-400 hover:text-white"
          aria-label="Toggle Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <Link to="/" className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
            <span className="text-xl">Σ</span>
          </div>
          <span className="font-bold text-xl tracking-tight text-white hidden sm:block">NexusLearn</span>
        </Link>
      </div>

      <div className="hidden md:flex flex-1 max-w-xl mx-12">
        <div className="relative w-full group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
          <input 
            type="text" 
            placeholder="Search curricula, expert faculty..." 
            className="w-full pl-12 pr-4 py-2.5 bg-[#0F172A] border border-slate-800 rounded-xl text-sm text-slate-300 focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-600"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-6">
        <div className="hidden lg:flex flex-col items-end mr-2">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Session Mode</span>
            <span className="text-xs font-semibold text-emerald-500 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Live: Distributed Systems
            </span>
        </div>
        
        <button className="p-2.5 hover:bg-slate-700/50 rounded-xl relative transition-colors text-slate-400 hover:text-white border border-transparent hover:border-slate-700">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-[#1E293B]"></span>
        </button>
        
        <div className="h-8 w-px bg-slate-800 mx-1"></div>
        
        <div className="flex items-center gap-3 pl-1">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-bold text-white">Vikas K.</p>
            <p className="text-[10px] text-slate-500 uppercase tracking-tighter font-bold">Standard Tier</p>
          </div>
          <button className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-blue-400 hover:bg-slate-700 transition-colors shadow-inner">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
}
