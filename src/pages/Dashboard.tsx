import { useState, useEffect } from "react";
import { 
  Trophy, 
  Clock, 
  Calendar, 
  CheckCircle, 
  Circle,
  Video,
  FileText,
  TrendingUp,
  ArrowRight,
  Activity,
  User
} from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

export default function Dashboard() {
  const [schedule, setSchedule] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/schedule")
      .then(res => res.json())
      .then(data => setSchedule(data));
  }, []);

  const stats = [
    { label: "Module Progress", value: "68%", sub: "4 Nodes Active", icon: TrendingUp, color: "text-blue-500 bg-blue-500/10 border-blue-500/20" },
    { label: "Sync Hours", value: "24h", sub: "Last 7 Days", icon: Video, color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" },
    { label: "Validated Units", value: "12", sub: "92% Accuracy", icon: Trophy, color: "text-amber-500 bg-amber-500/10 border-amber-500/20" },
  ];

  return (
    <div className="space-y-12 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-800">
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-white tracking-tight">Growth Monitoring</h1>
          <p className="text-slate-500 max-w-xl">Unified performance metrics and curriculum synchronization metrics for your personal learning node.</p>
        </div>
        <div className="flex gap-4">
           <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-blue-600/20 hover:bg-blue-500 transition-all border border-blue-500/20">
             Sync Repository
           </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-[#1E293B] p-8 rounded-[2rem] border border-slate-800 shadow-xl space-y-6 hover:border-blue-500/30 transition-all"
          >
            <div className={cn("p-4 w-fit rounded-2xl border", stat.color)}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-3xl font-black text-white tabular-nums tracking-tighter">{stat.value}</p>
              <p className="text-[10px] font-black text-slate-500 mt-2 tracking-[0.2em] uppercase">{stat.label}</p>
              <p className="text-xs text-slate-400 font-medium mt-1">{stat.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div className="bg-[#1E293B] rounded-[2.5rem] border border-slate-800 shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-800 flex items-center justify-between bg-slate-800/30">
              <h2 className="font-extrabold text-white uppercase tracking-widest text-sm">Session Matrix</h2>
              <div className="flex items-center gap-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                <Calendar className="w-4 h-4 text-blue-500" /> APRIL 24, 2026
              </div>
            </div>
            
            <div className="divide-y divide-slate-800">
              {schedule.map((item, idx) => (
                <div key={item.id} className="p-8 flex items-start justify-between group hover:bg-[#111827] transition-all duration-300">
                  <div className="flex gap-6">
                    <div className="pt-1.5 font-mono text-[10px] text-slate-600 font-bold uppercase tracking-tighter">
                       [{idx + 1}]
                    </div>
                    <div className="space-y-2">
                       <p className="text-lg font-bold text-slate-200 group-hover:text-blue-400 transition-colors uppercase tracking-tight">{item.title}</p>
                       <div className="flex items-center gap-6 text-[10px] font-medium text-slate-500 uppercase tracking-widest">
                         <span className="flex items-center gap-2"><Clock className="w-3 h-3 text-blue-500" /> {item.time}</span>
                         <span className="flex items-center gap-2 font-black text-slate-400"><User className="w-3 h-3 text-blue-500" /> {item.instructor}</span>
                       </div>
                    </div>
                  </div>
                  {item.type === "Live" ? (
                    <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-3 transition-all shadow-lg shadow-blue-600/20 hover:scale-105">
                      SESSION <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    </button>
                  ) : (
                    <button className="bg-slate-800/50 hover:bg-slate-800 text-slate-400 border border-slate-700 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all">
                      REPOSITORY
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[100px] rounded-full -mr-20 -mt-20" />
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="space-y-4 max-w-md">
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-100">Milestone Intelligence</p>
                   <h3 className="text-3xl font-black leading-tight tracking-tight uppercase">Curriculum Sync: 75%</h3>
                   <p className="text-blue-100/80 font-medium text-sm leading-relaxed">
                     Your academic node is currently 75% aligned with the Distributed Systems core. 2 more modules required for Phase 1 validation.
                   </p>
                   <div className="h-2 bg-black/20 rounded-full overflow-hidden mt-6 p-0.5 border border-white/10">
                      <div className="h-full bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-1000 w-3/4" />
                   </div>
                </div>
                <div className="w-full md:w-auto">
                   <button className="bg-white text-blue-600 px-8 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all shadow-xl shadow-black/20 w-full">
                     Validate Status
                   </button>
                </div>
              </div>
          </div>
        </div>

        <div className="space-y-10">
          <div className="bg-[#1E293B] rounded-[2.5rem] border border-slate-800 p-10 space-y-10 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-slate-700/10 blur-3xl rounded-full" />
            <h3 className="text-xs font-black text-slate-500 tracking-[0.3em] uppercase relative z-10">Pending Validations</h3>
            <div className="space-y-6 relative z-10">
              {[
                { title: "Distributed Arch Essay", ddl: "Tomorrow", priority: "high" },
                { title: "Binary Logic Quiz", ddl: "26 APR", priority: "low" }
              ].map((task, i) => (
                <div key={i} className="flex items-center justify-between p-6 rounded-3xl bg-[#0F172A] border border-slate-700/50 group hover:border-blue-500/30 transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-500">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-200 tracking-tight leading-tight group-hover:text-white transition-colors">{task.title}</p>
                      <p className="text-[10px] uppercase font-black text-rose-500 tracking-widest mt-1">DUE: {task.ddl}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-700 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#1E293B] rounded-[2.5rem] border border-slate-800 p-10 space-y-10 shadow-xl">
            <h3 className="text-xs font-black text-slate-500 tracking-[0.3em] uppercase">Sync Logs</h3>
            <div className="space-y-8">
              {[
                { text: "Module CS101 Synced", time: "2h ago", icon: TrendingUp, color: "text-blue-500" },
                { text: "Node 4 Connection Stable", time: "4h ago", icon: Activity, color: "text-emerald-500" },
                { text: "Achievement: Early Sync", time: "1d ago", icon: Trophy, color: "text-amber-500" }
              ].map((activity, idx) => (
                <div key={idx} className="flex gap-5 group cursor-pointer">
                  <div className="pt-1">
                    <activity.icon className={cn("w-4 h-4", activity.color)} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-300 group-hover:text-white transition-colors tracking-tight">{activity.text}</p>
                    <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full text-[10px] font-black text-slate-500 hover:text-blue-400 transition-colors uppercase tracking-[0.3em] pt-4">View All Logs</button>
          </div>
        </div>
      </div>
    </div>
  );
}
