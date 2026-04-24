import { motion } from "motion/react";
import { Clock, Search, Filter, PlayCircle, FileText } from "lucide-react";
import { cn } from "../lib/utils";

export default function History() {
  const sessions = [
    { id: 1, title: "Distributed Systems Protocol", instructor: "Dr. Elena Vance", date: "Today, 10:00 AM", duration: "1h 20m", type: "Live" },
    { id: 2, title: "Neural Networks Fundamentals", instructor: "Prof. Alan Turing Jr.", date: "Yesterday, 2:30 PM", duration: "45m", type: "Video" },
    { id: 3, title: "Quantum Logic Gates", instructor: "Dr. Richard Feynman", date: "April 22, 2026", duration: "2h 15m", type: "Video" },
    { id: 4, title: "System Node Validation", instructor: "Nexus Core AI", date: "April 21, 2026", duration: "30m", type: "Interactive" },
  ];

  return (
    <div className="space-y-12 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-800">
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-white tracking-tight uppercase">Transmission History</h1>
          <p className="text-slate-500 max-w-xl">Complete log of your learning node sessions, curriculum synchronizations, and expert broadcasts.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-blue-400" />
            <input 
              type="text" 
              placeholder="Search logs..." 
              className="pl-12 pr-4 py-2.5 bg-[#1E293B] border border-slate-700 rounded-xl text-sm text-slate-300 focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium"
            />
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-[#1E293B] border border-slate-700 rounded-xl text-slate-400 hover:text-slate-200 transition-colors text-sm font-black uppercase tracking-widest">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {sessions.map((session, idx) => (
          <motion.div
            key={session.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="group flex flex-col md:flex-row items-center justify-between p-8 bg-[#1E293B] border border-slate-800 rounded-[2.5rem] hover:border-blue-500/30 transition-all duration-300 gap-6 shadow-xl"
          >
            <div className="flex items-center gap-8 w-full md:w-auto">
              <div className="w-16 h-16 rounded-[1.5rem] bg-[#0F172A] border border-slate-700 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                {session.type === "Live" ? <PlayCircle className="w-8 h-8 text-rose-500" /> : <FileText className="w-8 h-8 text-blue-500" />}
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">{session.date}</p>
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors tracking-tight uppercase leading-none">{session.title}</h3>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{session.instructor}</p>
              </div>
            </div>

            <div className="flex items-center gap-12 w-full md:w-auto justify-between md:justify-end">
              <div className="text-right">
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Duration</p>
                <p className="text-sm font-black text-slate-300 tabular-nums uppercase">{session.duration}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Status</p>
                <p className="text-sm font-black text-emerald-500 uppercase">Synced</p>
              </div>
              <button className="px-6 py-3 bg-[#0F172A] border border-slate-700 rounded-xl text-[10px] font-black text-slate-400 uppercase tracking-widest hover:bg-slate-800 hover:text-white transition-all">
                Replay Node
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
