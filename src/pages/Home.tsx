import { ArrowRight, Video, BookOpen, Clock, Users, PlayCircle, Star, Home as HomeIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

export default function Home() {
  const stats = [
    { label: "Active Enrolment", value: "10M+", icon: Users, color: "text-blue-500 bg-blue-500/10 border-blue-500/20" },
    { label: "Global Campus", value: "5000+", icon: HomeIcon, color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" },
    { label: "Curricula", value: "1.2K", icon: BookOpen, color: "text-amber-500 bg-amber-500/10 border-amber-500/20" },
    { label: "Uptime", value: "99.9%", icon: Video, color: "text-rose-500 bg-rose-500/10 border-rose-500/20" },
  ];

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative rounded-[2rem] bg-[#1E293B] border border-slate-800 text-slate-200 overflow-hidden p-8 md:p-20 shadow-2xl">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-600/10 to-transparent pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }} 
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-3 px-4 py-1.5 bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20 text-xs font-bold uppercase tracking-widest"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Adaptive Node: Region 4 Active
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight text-white"
          >
            Universal <span className="text-blue-500 underline decoration-blue-500/30 underline-offset-8">Intelligence</span> for All.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg md:text-xl max-w-xl leading-relaxed"
          >
            Bridge the quality gap with low-bandwidth optimized expert faculty streams and AI-driven curriculum mapping.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <Link to="/live/active" className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all hover:scale-105 shadow-xl shadow-blue-600/20">
              Enter Session <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/courses" className="bg-slate-800/50 hover:bg-slate-800 text-white border border-slate-700 px-10 py-4 rounded-2xl font-bold transition-all backdrop-blur-sm">
              View Repository
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-[#1E293B] p-8 rounded-3xl border border-slate-800 flex items-center gap-6 group hover:border-blue-500/50 transition-all shadow-lg"
          >
            <div className={cn("p-4 rounded-2xl border", stat.color)}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-white tracking-tighter">{stat.value}</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Featured Courses */}
      <section className="space-y-10">
        <div className="flex items-end justify-between border-b border-slate-800 pb-8">
          <div className="space-y-1">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">Active Curricula</h2>
            <p className="text-slate-500 text-sm">Industrial-grade learning modules for modern engineering.</p>
          </div>
          <Link to="/courses" className="px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-300 font-bold text-xs flex items-center gap-2 transition-colors border border-slate-700">
            REPOSITORY <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            { 
              id: "1", 
              title: "Distributed Systems Architecture", 
              instructor: "Dr. Elena Vance", 
              rating: "4.9", 
              students: "15k",
              image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800" 
            },
            { 
              id: "2", 
              title: "AI & Neural Networks Level 1", 
              instructor: "Prof. Alan Turing Jr.", 
              rating: "5.0", 
              students: "42k",
              image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800" 
            }
          ].map((course) => (
            <Link key={course.id} to={`/course/${course.id}`} className="group block space-y-6">
              <div className="aspect-[16/10] rounded-[2rem] overflow-hidden relative border border-slate-800 shadow-2xl">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/20 to-transparent p-8 flex flex-col justify-end">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center">
                      <PlayCircle className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-white text-xs font-bold tracking-widest uppercase">Start module</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3 px-2">
                <h3 className="font-extrabold text-xl text-white group-hover:text-blue-400 transition-colors tracking-tight leading-tight">{course.title}</h3>
                <div className="flex items-center justify-between">
                   <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{course.instructor}</p>
                   <div className="flex items-center gap-1 text-blue-400">
                     <Star className="w-3.5 h-3.5 fill-current" />
                     <span className="text-xs font-black">{course.rating}</span>
                   </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Adaptive Streaming Banner */}
      <section className="bg-blue-600 rounded-[2.5rem] p-12 overflow-hidden relative shadow-[0_20px_50px_rgba(37,99,235,0.3)]">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,#2563EB_25%,#3B82F6_50%,#2563EB_75%)] opacity-50 bg-[length:400%_400%] animate-gradient"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 text-white">
          <div className="space-y-4 max-w-lg">
            <h2 className="text-4xl font-black tracking-tighter uppercase leading-none">Adaptive Precision</h2>
            <p className="text-blue-100/80 font-medium leading-relaxed">
              Proprietary node-sync ensures buffer-free learning on 200kbps networks. Quality that respects your infrastructure.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
             <div className="bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center">
                <p className="text-[10px] font-black uppercase tracking-widest text-blue-200 mb-1">Latency</p>
                <p className="text-3xl font-black tabular-nums">24ms</p>
             </div>
             <div className="bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center">
                <p className="text-[10px] font-black uppercase tracking-widest text-blue-200 mb-1">Bitrate</p>
                <p className="text-3xl font-black tabular-nums">250kb</p>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
