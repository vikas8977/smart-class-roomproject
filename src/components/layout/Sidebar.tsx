import { Link, useLocation } from "react-router-dom";
import { 
  Home, 
  BookOpen, 
  Video, 
  LayoutDashboard, 
  Settings, 
  HelpCircle,
  Clock,
  Download
} from "lucide-react";
import { cn } from "../../lib/utils";

interface SidebarProps {
  isOpen: boolean;
}

export default function Sidebar({ isOpen }: SidebarProps) {
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: "Overview", path: "/" },
    { icon: BookOpen, label: "Curriculum", path: "/courses" },
    { icon: Video, label: "Live Hub", path: "/live/active" },
    { icon: LayoutDashboard, label: "My Growth", path: "/dashboard" },
    { icon: Clock, label: "History", path: "/history" },
    { icon: Download, label: "Offline Mode", path: "/downloads" },
  ];

  return (
    <aside 
      className={cn(
        "fixed left-0 top-16 h-[calc(100vh-64px)] bg-[#1E293B] border-r border-slate-800 transition-all duration-300 z-40 overflow-y-auto w-64 shadow-2xl",
        !isOpen && "-translate-x-full"
      )}
    >
      <div className="flex flex-col h-full py-8">
        <div className="px-8 mb-8 space-y-4">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Curriculum Progress</p>
          <div className="space-y-2">
            <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
               <div className="h-full bg-blue-500 w-[45%] rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
            </div>
            <p className="text-[10px] text-slate-400 font-medium">12 of 28 modules completed</p>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all duration-300 group text-sm",
                  isActive 
                    ? "bg-blue-600/10 text-blue-400 font-bold border border-blue-500/20" 
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent"
                )}
              >
                <item.icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", isActive ? "text-blue-500" : "text-slate-500")} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto px-4 space-y-2 border-t border-slate-800 pt-8 mx-2">
          <Link
            to="/settings"
            className="flex items-center gap-4 px-5 py-3 rounded-2xl text-slate-500 hover:bg-slate-800/50 hover:text-slate-200 transition-all text-sm font-medium"
          >
            <Settings className="w-5 h-5 opacity-60" />
            System Rules
          </Link>
          <button className="w-full flex items-center gap-4 px-5 py-3 rounded-2xl text-slate-500 hover:bg-slate-800/50 hover:text-slate-200 transition-all text-sm font-medium">
             <HelpCircle className="w-5 h-5 opacity-60" />
             Support Center
          </button>
        </div>
      </div>
    </aside>
  );
}
