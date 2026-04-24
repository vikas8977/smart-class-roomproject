import { useState, useRef, useEffect } from "react";
import { 
  Mic, MicOff, 
  Video as VideoIcon, VideoOff, 
  Monitor, Hand, 
  MessageSquare, Users, 
  Settings, X,
  Send,
  Layout,
  MoreVertical,
  ShieldCheck,
  Zap
} from "lucide-react";
import { cn } from "../lib/utils";

export default function LiveClassroom() {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [showChat, setShowChat] = useState(true);
  const [messages, setMessages] = useState<{ user: string; text: string; time: string }[]>([
    { user: "Dr. Elena Vance", text: "Initializing Distributed Systems session. Status: SYNCED.", time: "10:00 AM" },
    { user: "Node_User_78", text: "Ready for protocol briefing.", time: "10:01 AM" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { user: "Node_You", text: input, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setInput("");
  };

  return (
    <div className="fixed inset-0 top-16 bg-[#0F172A] flex flex-col z-[45] ml-0 md:ml-64 transition-all duration-300">
      {/* Top Header */}
      <div className="h-16 bg-[#1E293B] border-b border-slate-800 flex items-center justify-between px-8 shadow-xl">
        <div className="flex items-center gap-6 text-white">
          <div className="bg-rose-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] animate-pulse shadow-lg shadow-rose-600/20">Active Node</div>
          <h1 className="font-extrabold text-sm tracking-tight uppercase">System: Distributed Architecture - Dr. Elena Vance</h1>
          <div className="hidden lg:flex items-center gap-3 text-[10px] text-slate-500 border-l border-slate-800 pl-6 uppercase tracking-widest font-black">
            <Zap className="w-4 h-4 text-blue-500" /> 
            SYNC RATE: <span className="text-blue-400">1.2 Gbps</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-1.5 bg-slate-800/50 border border-slate-700/50 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-400">
             <ShieldCheck className="w-4 h-4 text-blue-500" /> SECURE TUNNEL
          </div>
          <button className="text-slate-500 hover:text-white transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Gallery / Content */}
        <div className="flex-1 relative bg-[#0F172A] p-6 flex flex-col gap-6">
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Main Speaker (Faculty) */}
            <div className="lg:col-span-3 bg-[#1E293B] rounded-[3rem] overflow-hidden relative border border-slate-800 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)]">
              <div className="absolute top-6 left-6 z-10 flex items-center gap-3">
                 <div className="bg-blue-600 px-4 py-1.5 rounded-xl text-white text-[10px] font-black tracking-widest uppercase shadow-xl">Lead Faculty</div>
              </div>
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1E293B] to-[#0F172A]">
                <div className="text-center space-y-8 p-10">
                   <div className="w-40 h-40 rounded-[2.5rem] bg-blue-600 flex items-center justify-center text-5xl font-black text-white mx-auto shadow-2xl shadow-blue-500/20 relative">
                     EV
                     <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full border-4 border-[#1E293B] animate-pulse" />
                   </div>
                   <div className="space-y-2">
                    <p className="text-white text-2xl font-black tracking-tight uppercase">Dr. Elena Vance</p>
                    <p className="text-slate-500 text-xs font-black tracking-[0.3em] uppercase">Broadcasting via Central Node</p>
                   </div>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 bg-slate-900/80 px-4 py-2 rounded-xl text-white text-[10px] font-black uppercase tracking-widest backdrop-blur-xl border border-white/5">
                Elena_Vance_Primary
              </div>
            </div>

            {/* Participants Grid (Sidebar in main) */}
            <div className="hidden lg:flex flex-col gap-6 overflow-y-auto pr-2 no-scrollbar">
              {[1,2,3,4,5].map(i => (
                <div key={i} className="aspect-video bg-[#1E293B] rounded-[1.5rem] border border-slate-800 relative overflow-hidden shrink-0 group hover:border-blue-500/30 transition-all cursor-pointer">
                  <div className="w-full h-full flex items-center justify-center text-slate-700 bg-slate-800/30">
                    <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-black uppercase transition-all group-hover:scale-110">N{i}</div>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-slate-900/60 px-2 py-1 rounded-lg text-[10px] text-slate-400 font-bold uppercase tracking-wider backdrop-blur-md">Node_7{i}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chat Sidebar */}
        {showChat && (
          <div className="w-96 bg-[#1E293B] border-l border-slate-800 flex flex-col shadow-2xl">
            <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-800/30">
              <h2 className="text-white font-black text-xs tracking-[0.2em] uppercase">In-Session Link</h2>
              <button onClick={() => setShowChat(false)} className="text-slate-500 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar">
              <div className="p-4 bg-slate-800/50 rounded-2xl text-[10px] text-slate-500 leading-relaxed font-bold uppercase tracking-widest text-center border border-slate-700/30">
                Log entries are encrypted end-to-node.
              </div>
              
              {messages.map((msg, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={cn("text-[10px] font-black uppercase tracking-widest", msg.user.startsWith("Node_You") ? "text-blue-400" : "text-white")}>{msg.user}</span>
                    <span className="text-[10px] text-slate-600 font-black">{msg.time}</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed font-medium">{msg.text}</p>
                </div>
              ))}
            </div>

            <div className="p-6 border-t border-slate-800 bg-slate-900/30">
              <div className="flex gap-4">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Query system log..."
                  className="flex-1 bg-[#0F172A] border border-slate-800 rounded-2xl px-6 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all font-medium placeholder:text-slate-600"
                />
                <button onClick={handleSend} className="bg-blue-600 p-3 rounded-2xl text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 active:scale-95">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Control Bar */}
      <div className="h-24 bg-[#1E293B] border-t border-slate-800 flex items-center justify-between px-12 shadow-[0_-10px_40px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-1 text-slate-500 font-mono text-[10px] font-black tracking-widest uppercase">
           [{new Date().getHours()}:{new Date().getMinutes().toString().padStart(2, '0')}] | ACTIVE_SYNC_v4
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className={cn(
              "w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-xl hover:scale-110 active:scale-90",
              isMuted ? "bg-rose-600 text-white shadow-rose-600/20" : "bg-slate-800 text-white hover:bg-slate-700 border border-slate-700"
            )}
          >
            {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
          </button>
          <button 
            onClick={() => setIsVideoOn(!isVideoOn)}
            className={cn(
              "w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-xl hover:scale-110 active:scale-90",
              !isVideoOn ? "bg-rose-600 text-white shadow-rose-600/20" : "bg-slate-800 text-white hover:bg-slate-700 border border-slate-700"
            )}
          >
            {!isVideoOn ? <VideoOff className="w-6 h-6" /> : <VideoIcon className="w-6 h-6" />}
          </button>
          <button className="w-14 h-14 bg-slate-800 rounded-full flex items-center justify-center text-white hover:bg-slate-700 border border-slate-700 transition-all shadow-xl hover:scale-110">
            <Monitor className="w-6 h-6" />
          </button>
          <button className="w-14 h-14 bg-slate-800 rounded-full flex items-center justify-center text-white hover:bg-slate-700 border border-slate-700 transition-all shadow-xl hover:scale-110">
            <Hand className="w-6 h-6" />
          </button>
          <div className="w-px h-10 bg-slate-800 mx-2" />
          <button className="bg-rose-600 rounded-2xl flex items-center justify-center text-white font-black text-xs uppercase tracking-widest hover:bg-rose-500 transition-all px-8 py-4 shadow-xl shadow-rose-600/20 active:scale-95">
            Disconnect
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-3 text-slate-500 hover:text-white transition-colors"><Layout className="w-5 h-5" /></button>
          <button className="p-3 text-slate-500 hover:text-white transition-colors relative">
            <Users className="w-5 h-5" />
            <span className="absolute top-3 right-3 w-4 h-4 bg-blue-600 rounded-full text-[8px] font-black flex items-center justify-center text-white border-2 border-[#1E293B]">42</span>
          </button>
          <button 
            onClick={() => setShowChat(!showChat)}
            className={cn("p-3 relative transition-colors", showChat ? "text-blue-400" : "text-slate-500 hover:text-white")}
          >
            <MessageSquare className="w-5 h-5" />
            <span className="absolute top-4 right-4 w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span>
          </button>
          <button className="p-3 text-slate-500 hover:text-white transition-colors"><MoreVertical className="w-5 h-5" /></button>
        </div>
      </div>
    </div>
  );
}
