import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  Play, 
  CheckCircle2, 
  Clock, 
  Download, 
  Share2, 
  MoreHorizontal,
  ChevronRight,
  Lock
} from "lucide-react";
import { cn } from "../lib/utils";

interface CourseContent {
  id: string;
  title: string;
  duration: string;
}

interface Course {
  id: string;
  title: string;
  instructor: string;
  description: string;
  thumbnail: string;
  content: CourseContent[];
}

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState<Course | null>(null);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/courses")
      .then(res => res.json())
      .then(data => {
        const found = data.find((c: any) => c.id === id);
        setCourse(found);
        if (found?.content?.length) setActiveVideo(found.content[0].id);
      });
  }, [id]);

  if (!course) return (
    <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
      <div className="w-12 h-12 border-4 border-blue-600/30 border-t-blue-600 rounded-full animate-spin" />
      <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-xs">Accessing Repository...</p>
    </div>
  );

  return (
    <div className="space-y-12 pb-20">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">
        <Link to="/courses" className="hover:text-blue-400 transition-colors">Repository</Link>
        <ChevronRight className="w-3 h-3 text-slate-700" />
        <span className="text-slate-300">{course.title}</span>
      </nav>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Main Content (Videos/Description) */}
        <div className="lg:col-span-2 space-y-10">
          <div className="aspect-video bg-black rounded-[3rem] overflow-hidden shadow-2xl relative group border border-slate-800">
            <video 
              className="w-full h-full object-contain"
              src="https://www.w3schools.com/html/mov_bbb.mp4"
              controls
              poster={course.thumbnail}
            />
          </div>

          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-800">
               <div className="space-y-2">
                 <h1 className="text-4xl font-extrabold text-white tracking-tight">{course.title}</h1>
                 <div className="flex items-center gap-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold">
                        {course.instructor.charAt(0)}
                      </div>
                      <span className="text-slate-300">{course.instructor}</span>
                    </div>
                    <div className="flex items-center gap-2 border-l border-slate-800 pl-6">
                      <Clock className="w-4 h-4 text-blue-500" />
                      <span>REL APRIL 2026</span>
                    </div>
                 </div>
               </div>
               <div className="flex gap-4">
                  <button className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 hover:text-white transition-all border border-slate-700/50"><Share2 className="w-5 h-5" /></button>
                  <button className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 hover:text-white transition-all border border-slate-700/50"><MoreHorizontal className="w-5 h-5" /></button>
               </div>
            </div>
            
            <div className="bg-[#1E293B] p-10 rounded-[2.5rem] border border-slate-800 shadow-xl space-y-6">
              <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.3em]">Module Overview</h3>
              <p className="text-slate-300 leading-relaxed font-medium">{course.description}</p>
            </div>
          </div>
        </div>

        {/* Sidebar (Syllabus) */}
        <div className="space-y-8">
          <div className="bg-[#1E293B] rounded-[2.5rem] border border-slate-800 shadow-2xl overflow-hidden sticky top-28">
            <div className="p-8 border-b border-slate-800 flex items-center justify-between bg-slate-800/30">
              <h3 className="font-extrabold text-white text-sm uppercase tracking-widest">Syllabus Matrix</h3>
              <span className="text-[10px] font-black text-blue-400 tracking-widest">60% VALIDATED</span>
            </div>
            
            <div className="divide-y divide-slate-800">
              {course.content.map((video, idx) => (
                <button
                  key={video.id}
                  onClick={() => setActiveVideo(video.id)}
                  className={cn(
                    "w-full p-6 flex items-start gap-6 transition-all text-left group",
                    activeVideo === video.id ? "bg-[#0F172A]" : "hover:bg-[#111827]"
                  )}
                >
                  <div className="mt-1">
                    {idx === 0 ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    ) : (idx === 1 ? (
                      <Play className="w-5 h-5 text-blue-500 fill-current" />
                    ) : (
                      <Lock className="w-5 h-5 text-slate-700" />
                    ))}
                  </div>
                  <div className="flex-1 space-y-2">
                    <p className={cn("text-sm font-bold tracking-tight uppercase leading-tight", activeVideo === video.id ? "text-blue-400" : "text-slate-400")}>
                      {idx + 1}. {video.title}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{video.duration} MIN</span>
                      <span className="text-[10px] text-blue-400 font-black tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">RESOURCES</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="p-8 space-y-4">
              <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20">
                <Download className="w-5 h-5" /> Sync Offline Node
              </button>
              <p className="text-[10px] text-center text-slate-500 font-black uppercase tracking-widest">
                Optimized for Distributed Access
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
