import { motion } from "motion/react";
import { Download, Search, HardDrive, Cpu, AlertCircle, Trash2, Play } from "lucide-react";

export default function Downloads() {
  const downloads = [
    { id: 1, title: "Distributed Systems Part 1", size: "450 MB", progress: "100%", status: "Ready", date: "2h ago" },
    { id: 2, title: "Neural Networks Full Course", size: "1.2 GB", progress: "45%", status: "Downloading", date: "Current" },
    { id: 3, title: "Binary Logic & Gates", size: "120 MB", progress: "100%", status: "Ready", date: "Yesterday" },
  ];

  return (
    <div className="space-y-12 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-800">
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-white tracking-tight uppercase text-glow">Offline Mode</h1>
          <p className="text-slate-500 max-w-xl">Localized curriculum snapshots for zero-latency learning on disconnected hardware nodes.</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-[#1E293B] border border-slate-800 p-6 rounded-3xl flex items-center gap-6 shadow-xl">
             <HardDrive className="w-8 h-8 text-blue-500" />
             <div>
               <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Local Storage</p>
               <p className="text-xl font-black text-white tabular-nums">12.4 GB / 50 GB</p>
             </div>
           </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xs font-black text-slate-600 tracking-[0.3em] uppercase ml-2">Snapshot Registry</h3>
          <div className="space-y-4">
            {downloads.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-[#1E293B] p-8 rounded-[2.5rem] border border-slate-800 hover:border-blue-500/30 transition-all shadow-xl"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-[#0F172A] rounded-2xl border border-slate-700 flex items-center justify-center">
                      <Cpu className={item.status === "Downloading" ? "w-6 h-6 text-emerald-500 animate-pulse" : "w-6 h-6 text-blue-500"} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-lg font-bold text-white uppercase tracking-tight leading-none">{item.title}</h4>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{item.size} • Last Synced {item.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-3 bg-slate-800 rounded-xl text-slate-400 hover:text-white transition-colors border border-slate-700">
                      <Play className="w-5 h-5 fill-current" />
                    </button>
                    <button className="p-3 bg-slate-800 rounded-xl text-slate-400 hover:text-rose-500 transition-colors border border-slate-700">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    <span>Node Integrity: {item.progress}</span>
                    <span>{item.status}</span>
                  </div>
                  <div className="h-1.5 bg-[#0F172A] rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: item.progress }}
                      className={`h-full rounded-full ${item.status === 'Downloading' ? 'bg-emerald-500' : 'bg-blue-600'} shadow-[0_0_10px_rgba(37,99,235,0.4)]`}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-10">
           <div className="bg-[#1E293B] p-10 rounded-[2.5rem] border border-slate-800 space-y-8 shadow-xl">
             <div className="flex items-center gap-4">
                <AlertCircle className="w-6 h-6 text-blue-500" />
                <h3 className="text-xs font-black text-white uppercase tracking-widest">Offline Policy</h3>
             </div>
             <p className="text-sm text-slate-400 font-medium leading-relaxed">
               Snapshots remain valid for 30 days without sync. Some interactive curriculum modules require a secondary node validation check (2G/3G compatible).
             </p>
             <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20">
               <Download className="w-5 h-5" /> Purge Cache
             </button>
           </div>
        </div>
      </div>
    </div>
  );
}
