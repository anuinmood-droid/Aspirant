
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import StudyPlanner from './components/StudyPlanner';
import SyllabusTracker from './components/SyllabusTracker';
import FocusMode from './components/FocusMode';
import LifeBalance from './components/LifeBalance';
/* Added User to lucide-react imports */
import { Menu, Bell, Search, Settings, ChevronRight, User } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'planner': return <StudyPlanner />;
      case 'syllabus': return <SyllabusTracker />;
      case 'focus': return <FocusMode />;
      case 'life': return <LifeBalance />;
      default: return (
        <div className="flex flex-col items-center justify-center h-[70vh] text-slate-300">
          <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
            <Settings size={40} className="animate-spin-slow" />
          </div>
          <h3 className="text-2xl font-black text-slate-800 tracking-tight">Feature in Development</h3>
          <p className="text-slate-500 font-medium mt-2">Our engineers are hand-crafting the {activeTab} experience.</p>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen flex selection:bg-indigo-100 selection:text-indigo-700 overflow-x-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 lg:ml-68 p-6 md:p-10 pb-28 lg:pb-12 max-w-[1600px] mx-auto w-full">
        {/* Top Header */}
        <header className="flex items-center justify-between mb-12 relative z-10">
          <div className="flex items-center gap-6">
            <div className="lg:hidden">
               <button className="p-3 bg-white rounded-2xl border border-slate-100 shadow-sm text-slate-600 hover:bg-slate-50">
                <Menu size={20} />
              </button>
            </div>
            <div className="hidden lg:flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest bg-white/50 px-4 py-2 rounded-full border border-slate-100">
              UPSC 2025 <ChevronRight size={12} /> <span className="text-indigo-600">{activeTab.replace('-', ' ')}</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-1.5 px-4 py-2.5 bg-white rounded-2xl border border-slate-200 shadow-sm text-sm font-bold text-slate-500 max-w-sm w-full mx-8">
            <Search size={18} className="text-slate-300" />
            <input type="text" placeholder="Search current affairs, topics, mocks..." className="bg-transparent border-none focus:outline-none w-full placeholder:text-slate-300" />
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-3 bg-white rounded-2xl border border-slate-100 text-slate-400 hover:text-slate-600 transition-colors shadow-sm group">
              <Bell size={20} className="group-hover:rotate-12 transition-transform" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-indigo-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-10 w-[1px] bg-slate-200 hidden sm:block mx-1"></div>
            <div className="flex items-center gap-3.5 p-1.5 pr-5 bg-white rounded-2xl border border-slate-100 shadow-sm group cursor-pointer hover:border-slate-300 transition-all">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-lg shadow-indigo-200 group-hover:rotate-6 transition-transform">
                JD
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-black text-slate-800 leading-none">John Doe</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Aspirant Level 4</p>
              </div>
            </div>
          </div>
        </header>

        {/* Core dynamic content */}
        <div className="relative z-0">
          {renderContent()}
        </div>

        {/* Mobile Navbar */}
        <div className="fixed bottom-6 left-6 right-6 lg:hidden z-50">
          <div className="bg-slate-950/90 backdrop-blur-xl border border-slate-800 p-2.5 rounded-[2.5rem] flex justify-around shadow-2xl">
            {['dashboard', 'planner', 'syllabus', 'focus'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 flex flex-col items-center justify-center p-3.5 rounded-3xl transition-all duration-300 ${
                  activeTab === tab ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'text-slate-500 hover:text-slate-400'
                }`}
              >
                {tab === 'dashboard' && <Menu size={20} />}
                {tab === 'planner' && <Bell size={20} />}
                {tab === 'syllabus' && <User size={20} />}
                {tab === 'focus' && <Menu size={20} />}
                <span className="text-[9px] font-black uppercase tracking-widest mt-1.5">{tab.slice(0, 4)}</span>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
