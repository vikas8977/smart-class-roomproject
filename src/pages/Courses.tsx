import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, Filter, BookOpen, Star, Users, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface Course {
  id: string;
  title: string;
  instructor: string;
  description: string;
  thumbnail: string;
}

export default function Courses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/courses")
      .then(res => res.json())
      .then(data => {
        setCourses(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-12 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-800">
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-white tracking-tight">Curriculum Repository</h1>
          <p className="text-slate-500 max-w-xl">Industrial-grade learning modules mapped for distributed learning nodes across various science and engineering departments.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-blue-400" />
            <input 
              type="text" 
              placeholder="Query curricula..." 
              className="pl-12 pr-4 py-2.5 bg-[#1E293B] border border-slate-700 rounded-xl text-sm text-slate-300 focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-[#1E293B] border border-slate-700 rounded-xl text-slate-400 hover:text-slate-200 transition-colors text-sm font-bold uppercase tracking-widest">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {loading ? (
          [1,2,3,4,5,6].map(i => (
            <div key={i} className="animate-pulse space-y-6 bg-[#1E293B] p-6 rounded-[2.5rem] border border-slate-800">
              <div className="aspect-video bg-slate-800 rounded-2xl" />
              <div className="h-6 bg-slate-800 w-3/4 rounded-lg" />
              <div className="h-4 bg-slate-800 w-1/2 rounded-lg" />
            </div>
          ))
        ) : (
          courses.map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="group bg-[#1E293B] rounded-[2.5rem] border border-slate-800 hover:border-blue-500/50 transition-all duration-500 overflow-hidden shadow-xl"
            >
              <Link to={`/course/${course.id}`} className="block relative aspect-[16/10] overflow-hidden m-4 rounded-[1.5rem] shadow-inner border border-slate-700/50">
                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent p-6 flex flex-col justify-end">
                   <div className="px-3 py-1 bg-blue-600 w-fit text-[10px] font-black tracking-widest text-white rounded-lg shadow-lg uppercase">Curv mapped</div>
                </div>
              </Link>
              <div className="p-8 pt-2 space-y-6">
                <div className="flex items-center gap-3 text-[10px] font-black text-blue-400 uppercase tracking-widest">
                  <div className="w-8 h-8 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  System Node
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-white leading-tight group-hover:text-blue-400 transition-colors tracking-tight">{course.title}</h3>
                  <p className="text-[10px] text-slate-500 text-sm font-bold uppercase tracking-widest mt-1">Lead Faculty: {course.instructor}</p>
                </div>
                
                <div className="flex items-center justify-between pt-6 border-t border-slate-800/50">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 text-amber-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-black tracking-tighter">4.9</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Users className="w-4 h-4" />
                      <span className="text-sm font-bold tracking-tighter">150k+ Enrolled</span>
                    </div>
                  </div>
                  <Link to={`/course/${course.id}`} className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-white hover:bg-blue-600 transition-all shadow-xl hover:scale-110 active:scale-95">
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
