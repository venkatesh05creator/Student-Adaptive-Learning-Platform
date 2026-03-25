import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Flame } from 'lucide-react';
import GlowBadge from './GlowBadge';

const Topbar = ({ title }) => {
  const { user } = useContext(AuthContext);

  return (
    <header className="h-20 bg-white sticky top-0 z-10 flex items-center justify-between px-8 border-b border-slate-200">
      
      {/* Left side: Page Title */}
      <div>
        <h1 className="text-2xl font-display font-bold text-slate-800 tracking-tight">{title}</h1>
      </div>
      
      <div className="flex items-center space-x-6">
        {/* Streak Badge */}
        <GlowBadge type="warn" icon={<Flame className="w-4 h-4" />} className="px-3 py-1.5 text-sm shadow-none">
          {user?.streak || 0} Days
        </GlowBadge>
        
        {/* User Profile Info */}
        <div className="flex items-center space-x-4 pl-6 border-l border-slate-200">
          <div className="text-right flex flex-col justify-center">
            <p className="font-bold text-slate-800 text-sm leading-tight">{user?.name || 'Student'}</p>
            <p className="text-[0.75rem] text-indigo-500 font-bold tracking-wide mt-0.5">{user?.goal || 'Placement'}</p>
          </div>
          
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 p-[2px] shadow-sm">
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center font-display font-bold text-indigo-600">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'S'}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
