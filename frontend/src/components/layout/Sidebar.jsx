import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  BrainCircuit, 
  BookOpen, 
  CalendarDays, 
  Map, 
  Settings,
  LogOut
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Overview', icon: LayoutDashboard },
  { path: '/quiz', label: 'Practice Quiz', icon: BrainCircuit },
  { path: '/learn', label: 'Learn Topic', icon: BookOpen },
  { path: '/plan', label: 'Study Plan', icon: CalendarDays },
  { path: '/roadmap', label: 'Learning Path', icon: Map },
];

const Sidebar = () => {
  const { logout } = useContext(AuthContext);

  return (
    <aside className="w-[240px] h-screen bg-white border-r border-slate-200 flex flex-col fixed left-0 top-0 z-20 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
      
      {/* Logo Area */}
      <div className="h-20 flex items-center px-6 border-b border-slate-100">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center mr-3 bg-gradient-to-br from-indigo-500 to-blue-500 shadow-sm">
          <BrainCircuit className="text-white w-5 h-5" />
        </div>
        <span className="font-display font-bold text-xl text-slate-800 tracking-tight">MemX</span>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-4 py-6 space-y-1.5">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center px-4 py-3 rounded-xl transition-all duration-200 font-semibold group ${
                isActive 
                  ? 'bg-indigo-50 text-indigo-700' 
                  : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-50'
              }`
            }
          >
            <item.icon className={`w-5 h-5 mr-3 transition-colors ${'$'}{({isActive}) => isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-indigo-500'}`} />
            <span className="text-[0.95rem]">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer Area */}
      <div className="p-4 border-t border-slate-100 space-y-1.5">
        <NavLink
            to="/profile"
            className={({ isActive }) => 
              `flex items-center px-4 py-3 rounded-xl transition-all duration-200 font-semibold group ${
                isActive 
                  ? 'bg-slate-100 text-slate-800' 
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
              }`
            }
          >
            <Settings className="w-5 h-5 mr-3 text-slate-400 group-hover:text-slate-600" />
            <span>Settings</span>
        </NavLink>
        <button 
          onClick={logout}
          className="w-full flex items-center px-4 py-3 rounded-xl text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors font-semibold group"
        >
          <LogOut className="w-5 h-5 mr-3 text-slate-400 group-hover:text-red-500" />
          Sign Out
        </button>
      </div>

    </aside>
  );
};

export default Sidebar;
