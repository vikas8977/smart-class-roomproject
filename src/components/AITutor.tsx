import { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, X, Bot, User, Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GoogleGenAI } from "@google/genai";
import { cn } from "../lib/utils";

// Safer access to env variable replaced by Vite define
const GEMINI_KEY = process.env.GEMINI_API_KEY || "";
const ai = new GoogleGenAI({ apiKey: GEMINI_KEY });

export default function AITutor() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "assistant" | "user"; content: string }[]>([
    { role: "assistant", content: "NexusLearn AI synced. How can I facilitate your curriculum today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    if (!GEMINI_KEY) {
      setMessages(prev => [...prev, { role: "assistant", content: "AI Error: API Key not configured. Please check your environment variables." }]);
      return;
    }

    const userMessage = input;
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are NexusLearn AI, a hyper-intelligent academic assistant. 
        Context: You are helping a student on the NexusLearn platform which specializes in high-quality distributed learning.
        A student is asking: ${userMessage}
        Provide a concise, technically accurate, and professional academic response.`
      });
      
      setMessages(prev => [...prev, { role: "assistant", content: response.text || "Interface error: Null response." }]);
    } catch (error) {
       console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: "assistant", content: "System Interrupt: Neural link failed. Please retry connection." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 40, scale: 0.9, filter: "blur(10px)" }}
            className="mb-6 w-[380px] sm:w-[420px] h-[600px] bg-[#1E293B] rounded-[2rem] shadow-[0_32px_64px_rgba(0,0,0,0.4)] overflow-hidden border border-slate-700 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 bg-blue-600 text-white flex items-center justify-between relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl rounded-full -mr-10 -mt-10" />
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/20">
                  <Sparkles className="w-6 h-6 text-blue-100" />
                </div>
                <div>
                  <h3 className="font-black text-sm uppercase tracking-widest text-white">Neural Assistant</h3>
                  <p className="text-[10px] text-blue-200 flex items-center gap-2 font-bold">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    Core v3.2 Online
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-xl transition-all relative z-10 border border-transparent hover:border-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#0F172A]/50 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={cn(
                    "flex gap-4",
                    msg.role === "user" ? "flex-row-reverse" : ""
                  )}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border",
                    msg.role === "user" 
                      ? "bg-blue-600/10 border-blue-500/20 text-blue-400" 
                      : "bg-slate-800 border-slate-700 text-slate-400 shadow-xl"
                  )}>
                    {msg.role === "user" ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                  </div>
                  <div className={cn(
                    "max-w-[75%] p-4 rounded-3xl text-sm leading-relaxed shadow-lg",
                    msg.role === "user" 
                      ? "bg-blue-600 text-white rounded-tr-none" 
                      : "bg-[#1E293B] text-slate-300 border border-slate-700 rounded-tl-none"
                  )}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-slate-800 border border-slate-700 text-slate-400 flex items-center justify-center shadow-xl">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="bg-[#1E293B] p-4 rounded-3xl rounded-tl-none border border-slate-700 shadow-xl">
                    <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-6 bg-[#1E293B] border-t border-slate-800 mt-auto">
              <div className="flex gap-3">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask curriculum query..."
                  className="flex-1 bg-[#0F172A] border border-slate-800 rounded-2xl px-5 py-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-600"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading}
                  className="bg-blue-600 p-3 rounded-2xl text-white hover:bg-blue-500 disabled:opacity-50 transition-all shadow-xl shadow-blue-600/20 active:scale-95"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <p className="text-[10px] text-center text-slate-600 mt-4 font-bold uppercase tracking-widest">
                Nexus Intelligence Layer
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-18 h-18 bg-blue-600 rounded-[2rem] shadow-[0_20px_40px_rgba(37,99,235,0.3)] flex items-center justify-center text-white relative group active:bg-blue-700 transition-all border border-blue-500/20 hover:shadow-blue-500/40"
      >
        <MessageSquare className="w-8 h-8" />
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 rounded-full border-2 border-[#0F172A] flex items-center justify-center text-[10px] font-black">1</span>
        <div className="absolute right-full mr-6 bg-[#1E293B] px-4 py-2 rounded-2xl border border-slate-700 shadow-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-all whitespace-nowrap text-xs font-black text-slate-200 uppercase tracking-widest translate-x-4 group-hover:translate-x-0">
           Expert Sync Active
        </div>
      </motion.button>
    </div>
  );
}
