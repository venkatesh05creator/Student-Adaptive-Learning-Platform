import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { 
  User, Settings, Bell, Moon, Sun, Monitor, 
  Target, Shield, CheckCircle2, RefreshCw, Layout
} from 'lucide-react';
import FloatingCard from '../components/layout/FloatingCard';

const Profile = () => {
  const { user, updatePrefs, resetGoal } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('profile');
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    learningStyle: user?.explanationStyle === 'Advanced' ? 'Technical' : 'Simple',
    dailyGoal: '45 mins',
    theme: 'light',
    notifications: { email: true, push: false }
  });
  const [saveStatus, setSaveStatus] = useState(null);

  const tabs = [
    { id: 'profile', label: 'My Account', icon: User },
    { id: 'preferences', label: 'Preferences', icon: Settings },
    { id: 'learning', label: 'Learning Path', icon: Target }
  ];

  const handleSave = async () => {
    setSaveStatus('saving');
    try {
        await updatePrefs({
            explanationStyle: formData.learningStyle === 'Technical' ? 'Advanced' : 'Beginner'
        });
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus(null), 3000);
    } catch (err) {
        setSaveStatus(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto pb-24 fade-in pt-10 px-4 sm:px-6">
      <div className="flex flex-col lg:flex-row gap-10 items-start">
        
        {/* ── SIDEBAR NAVIGATION ── */}
        <div className="w-full lg:w-72 flex flex-col gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-full font-black text-sm transition-all active:scale-[0.98] ${
                activeTab === tab.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                  : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-100'
              }`}
            >
              <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-white' : 'text-slate-400'}`} />
              <span className="tracking-wide">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* ── MAIN CONTENT PANEL ── */}
        <div className="flex-1 w-full">
          <FloatingCard className="p-0 overflow-hidden shadow-sm border border-slate-100 rounded-[2rem] bg-white flex flex-col min-h-[500px]">
            
            {/* Header */}
            <div className="p-10 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
               <div>
                 <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                   {tabs.find(t => t.id === activeTab)?.label}
                 </h2>
                 <p className="text-sm text-slate-500 font-medium mt-1">Manage your platform experience and preferences</p>
               </div>
               <button 
                onClick={handleSave}
                disabled={saveStatus === 'saving'}
                className="flex items-center gap-2 px-8 py-3.5 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-md hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-50"
               >
                 {saveStatus === 'saving' ? 'Saving...' : saveStatus === 'saved' ? <><CheckCircle2 className="w-4 h-4" /> Saved</> : 'Save Changes'}
               </button>
            </div>

            <div className="p-10">
              
              {/* ACCOUNT TAB */}
              {activeTab === 'profile' && (
                <div className="space-y-10 max-w-2xl">
                  <div className="flex items-center gap-8">
                    <div className="relative group">
                      <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-4xl font-black text-white shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform duration-300 border-4 border-white">
                        {user?.name?.charAt(0).toUpperCase() || 'M'}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-3xl font-black text-slate-800 tracking-tight">{user?.name || 'User'}</h3>
                      <p className="text-slate-500 font-medium mt-1">{user?.email || 'user@example.com'}</p>
                      <div className="mt-4 flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg w-fit text-[10px] font-black uppercase tracking-widest">
                        <Shield className="w-3.5 h-3.5" /> SECURE ACCOUNT
                      </div>
                    </div>
                  </div>
                  
                  <div className="h-px bg-slate-100 w-full" />
                  
                  <div className="space-y-6">
                     <div>
                       <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3">Full Name</label>
                       <div className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-5 font-bold text-slate-800 opacity-60">
                         {user?.name || 'User'}
                       </div>
                     </div>
                     <div>
                       <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3">Email Address</label>
                       <div className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-5 font-bold text-slate-800 opacity-60">
                         {user?.email || 'user@example.com'}
                       </div>
                     </div>
                  </div>
                </div>
              )}

              {/* PREFERENCES TAB */}
              {activeTab === 'preferences' && (
                <div className="space-y-10 max-w-2xl">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    
                    {/* Theme Selection */}
                    <div className="space-y-4">
                       <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest">Theme Selection</label>
                       <div className="flex p-1.5 bg-slate-50 rounded-2xl border-2 border-slate-100">
                          {[
                            { id: 'light', icon: Sun },
                            { id: 'dark', icon: Moon },
                            { id: 'system', icon: Monitor }
                          ].map((t) => (
                            <button
                              key={t.id}
                              onClick={() => setFormData({...formData, theme: t.id})}
                              className={`flex-1 flex flex-col items-center justify-center gap-2 py-4 rounded-xl font-bold text-xs transition-all ${
                                formData.theme === t.id ? 'bg-white text-indigo-600 shadow-sm border border-slate-200' : 'text-slate-400 hover:text-slate-600'
                              }`}
                            >
                              <t.icon className="w-5 h-5 mb-1" />
                              <span className="capitalize">{t.id}</span>
                            </button>
                          ))}
                       </div>
                    </div>

                    {/* Notifications Toggle */}
                    <div className="space-y-4">
                       <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest">Notifications Toggle</label>
                       <div className="space-y-3">
                         <div className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100">
                            <div className="flex items-center gap-3">
                               <Bell className="w-5 h-5 text-indigo-500" />
                               <h4 className="font-bold text-slate-700 text-sm">Push Alerts</h4>
                            </div>
                            <div 
                              onClick={() => setFormData({...formData, notifications: {...formData.notifications, push: !formData.notifications.push}})}
                              className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors duration-300 ${formData.notifications.push ? 'bg-indigo-600' : 'bg-slate-300'}`}
                            >
                               <div className={`w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-300 ${formData.notifications.push ? 'translate-x-6' : 'translate-x-0'}`} />
                            </div>
                         </div>

                         <div className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100">
                            <div className="flex items-center gap-3">
                               <Layout className="w-5 h-5 text-indigo-500" />
                               <h4 className="font-bold text-slate-700 text-sm">Email Digest</h4>
                            </div>
                            <div 
                              onClick={() => setFormData({...formData, notifications: {...formData.notifications, email: !formData.notifications.email}})}
                              className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors duration-300 ${formData.notifications.email ? 'bg-indigo-600' : 'bg-slate-300'}`}
                            >
                               <div className={`w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-300 ${formData.notifications.email ? 'translate-x-6' : 'translate-x-0'}`} />
                            </div>
                         </div>
                       </div>
                    </div>
                  </div>
                </div>
              )}

              {/* LEARNING TAB */}
              {activeTab === 'learning' && (
                <div className="space-y-10 max-w-2xl">
                  
                  {/* Learning Style Toggle */}
                  <div className="space-y-4">
                    <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest">Learning Style</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {['Simple', 'Technical'].map((style) => (
                        <div 
                          key={style}
                          onClick={() => setFormData({...formData, learningStyle: style})}
                          className={`cursor-pointer p-6 rounded-3xl border-2 transition-all duration-300 relative ${
                            formData.learningStyle === style ? 'border-indigo-600 bg-indigo-50/50 shadow-sm' : 'border-slate-100 bg-slate-50 hover:border-indigo-200'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center absolute top-6 right-6 ${formData.learningStyle === style ? 'border-indigo-600' : 'border-slate-300'}`}>
                            {formData.learningStyle === style && <div className="w-2 h-2 rounded-full bg-indigo-600" />}
                          </div>
                          <h4 className={`text-xl font-black mb-1 ${formData.learningStyle === style ? 'text-indigo-800' : 'text-slate-700'}`}>{style}</h4>
                          <p className="text-sm text-slate-500 font-medium">
                            {style === 'Simple' ? 'Analogies and beginner-friendly concepts.' : 'In-depth code and architecture details.'}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Daily Goal Setting */}
                  <div className="space-y-4">
                     <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest">Daily Goal Setting</label>
                     <select 
                      value={formData.dailyGoal}
                      onChange={(e) => setFormData({...formData, dailyGoal: e.target.value})}
                      className="w-full bg-white border-2 border-slate-100 hover:border-indigo-300 rounded-3xl py-5 px-6 focus:outline-none focus:border-indigo-500 text-base font-black text-slate-700 appearance-none cursor-pointer transition-all shadow-sm"
                     >
                       <option>15 mins</option>
                       <option>30 mins</option>
                       <option>45 mins</option>
                       <option>1 hour</option>
                     </select>
                  </div>

                  <div className="h-px bg-slate-100 w-full" />

                  {/* Redefine Path */}
                  <div className="flex items-center justify-between p-8 bg-slate-50 border-2 border-slate-100 rounded-3xl">
                    <div className="flex-1 pr-6">
                      <h4 className="text-lg font-black text-slate-800 tracking-tight">Redefine Learning Path</h4>
                      <p className="text-sm text-slate-500 font-medium mt-1">Currently studying: <strong className="text-indigo-600 uppercase pt-1">{user?.goal}</strong>. Reset to start a new subject.</p>
                    </div>
                    <button 
                      onClick={() => setIsResetModalOpen(true)}
                      className="px-6 py-3 bg-white border-2 border-slate-200 text-indigo-600 rounded-xl font-black text-xs uppercase tracking-widest hover:border-indigo-500 hover:bg-indigo-50 transition-all active:scale-95 shadow-sm flex items-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4" /> Reset
                    </button>
                  </div>

                </div>
              )}
            </div>
          </FloatingCard>
      </div>

      {/* Reset Subject Modal */}
      {isResetModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setIsResetModalOpen(false)} />
          <div className="bg-white rounded-[2rem] shadow-2xl border border-white/50 w-full max-w-md overflow-hidden relative animate-in zoom-in duration-300">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-red-500" />
            <div className="p-10 text-center">
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-red-100">
                 <RefreshCw className="w-8 h-8 animate-spin-slow" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 tracking-tight mb-2">Reset Journey?</h3>
              <p className="text-slate-500 font-medium text-sm leading-relaxed mb-8">
                This will permanently clear your current roadmap for <strong className="text-slate-800 uppercase">{user?.goal}</strong> and all related progress tracking.
              </p>
              
              <div className="flex flex-col gap-3">
                <button 
                  onClick={async () => {
                    try {
                      setIsResetModalOpen(false);
                      await resetGoal();
                      window.location.href = '/onboarding';
                    } catch (err) {
                      console.error(err);
                      alert("Failed to reset. Please try again.");
                    }
                  }}
                  className="w-full py-4 bg-red-500 hover:bg-red-600 text-white font-black text-sm rounded-xl shadow-lg shadow-red-200 transition-all active:scale-95"
                >
                  Confirm Reset
                </button>
                <button 
                  onClick={() => setIsResetModalOpen(false)}
                  className="w-full py-4 bg-slate-50 hover:bg-slate-100 text-slate-500 font-bold text-sm rounded-xl transition-all"
                >
                  Keep Current Path
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  </div>
);
};

export default Profile;
