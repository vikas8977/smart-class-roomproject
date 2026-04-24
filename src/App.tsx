/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import LiveClassroom from "./pages/LiveClassroom";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import Downloads from "./pages/Downloads";
import AITutor from "./components/AITutor";

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <Router>
      <div className="min-h-screen bg-[#0F172A] text-slate-200 font-sans selection:bg-blue-500/30">
        <Navbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        
        <div className="flex pt-16 h-[calc(100vh-64px)] overflow-hidden">
          <Sidebar isOpen={isSidebarOpen} />
          
          <main className={`flex-1 transition-all duration-300 overflow-y-auto ${isSidebarOpen ? "ml-64" : "ml-0"}`}>
            <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-10">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/course/:id" element={<CourseDetail />} />
                <Route path="/live/:id" element={<LiveClassroom />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/history" element={<History />} />
                <Route path="/downloads" element={<Downloads />} />
              </Routes>
            </div>
          </main>
        </div>

        {/* Global AI Floating Chat */}
        <AITutor />
      </div>
    </Router>
  );
}
