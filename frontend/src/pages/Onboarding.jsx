import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ProgressContext } from '../context/ProgressContext';
import { useNavigate } from 'react-router-dom';
import { Loader2, BrainCircuit, CheckCircle2, Search, X, Sparkles } from 'lucide-react';
import api from '../api/api';

const SUBJECT_CATEGORIES = [
  {
    category: 'Computer Science',
    subjects: [
      { id: 'dsa', label: 'Data Structures & Algorithms' },
      { id: 'os', label: 'Operating Systems' },
      { id: 'dbms', label: 'Database Management Systems' },
      { id: 'cn', label: 'Computer Networks' },
    ]
  },
  {
    category: 'Programming',
    subjects: [
      { id: 'python', label: 'Python Programming' },
      { id: 'java', label: 'Java Programming' },
      { id: 'javascript', label: 'JavaScript / TypeScript' },
    ]
  },
  {
    category: 'AI / ML',
    subjects: [
      { id: 'ml', label: 'Machine Learning' },
      { id: 'genai', label: 'Generative AI & LLMs' },
    ]
  }
];

const ALL_SUBJECTS = SUBJECT_CATEGORIES.flatMap(c => c.subjects);

const LEVELS = [
  { id: 'beginner',     label: 'Beginner',     desc: 'New to this topic',         icon: '🌱' },
  { id: 'intermediate', label: 'Intermediate',  desc: 'Know the basics, go deeper', icon: '🚀' },
  { id: 'advanced',     label: 'Advanced',      desc: 'Master advanced concepts',   icon: '⚡' },
];

const Onboarding = () => {
  const { user, updatePrefs } = useContext(AuthContext);
  const { fetchRoadmap } = useContext(ProgressContext);
  const navigate = useNavigate();
  const [subjectSearch, setSubjectSearch] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('Personalizing...');
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    goal: '',
    goalLabel: '',
    explanationStyle: 'beginner',
  });

  // If user already has a goal, they shouldn't be here
  useEffect(() => {
    if (user?.goal && user.goal !== 'custom' && user.goal !== 'placement') {
      navigate('/roadmap');
    }
  }, [user, navigate]);

  const selectSubject = (subj) => {
    setFormData({ ...formData, goal: subj.id, goalLabel: subj.label });
    setSubjectSearch(subj.label);
    setShowDropdown(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const finalGoal = formData.goal || subjectSearch;
    if (!finalGoal) {
      setError('Please select or type a subject.');
      return;
    }

    setLoading(true);
    setLoadingText('Saving preferences...');
    try {
      // 1. Update user preferences
      await updatePrefs({
        goal: finalGoal,
        explanationStyle: formData.explanationStyle
      });

      // 2. Generate AI Roadmap
      setLoadingText('AI is crafting your roadmap...');
      await api.post('/roadmap/generate');
      
      // 3. Refresh roadmap data in context
      await fetchRoadmap();

      // 4. Go to Learning Path
      navigate('/roadmap');
    } catch (err) {
      console.error(err);
      setError('AI is currently busy. Please try again in a few moments.');
      setLoading(false);
    }
  };

  const filteredSubjects = subjectSearch.length > 0
    ? ALL_SUBJECTS.filter(s => s.label.toLowerCase().includes(subjectSearch.toLowerCase()))
    : ALL_SUBJECTS;

  const inputBase = "w-full bg-white border-2 border-slate-200 rounded-xl text-slate-800 pl-10 pr-10 py-3.5 text-sm focus:outline-none focus:border-indigo-500 transition-all shadow-sm";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden relative">
        <div className="h-2 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500" />
        
        {loading && (
          <div className="absolute inset-0 z-50 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center animate-in fade-in duration-300">
            <div className="relative">
                <div className="w-20 h-20 rounded-full border-4 border-indigo-100 border-t-indigo-500 animate-spin" />
                <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-indigo-500 animate-pulse" />
            </div>
            <p className="mt-6 text-indigo-600 font-black text-xl tracking-tight">{loadingText}</p>
            <p className="text-slate-400 text-sm mt-1 font-medium italic">Building your learning path with Alpha Nimble AI</p>
          </div>
        )}

        <div className="p-10">
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center mb-5 shadow-xl shadow-indigo-100">
              <BrainCircuit className="text-white w-9 h-9" />
            </div>
            <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Welcome, {user?.name || 'Scholar'}</h2>
            <p className="text-slate-500 mt-2 font-medium">Let's tailor MemX to your learning goals</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-xs font-bold rounded-2xl text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Subject search */}
            <div className="relative">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-1">Focus Subject</label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                <input
                  type="text"
                  value={subjectSearch}
                  onChange={(e) => {
                    setSubjectSearch(e.target.value);
                    setShowDropdown(true);
                    setFormData({ ...formData, goal: '' });
                  }}
                  onFocus={() => setShowDropdown(true)}
                  placeholder="e.g. Operating Systems, React, ML..."
                  className={inputBase}
                />
                {subjectSearch && (
                  <button type="button" onClick={() => { setSubjectSearch(''); setFormData({ ...formData, goal: '' }); }} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500">
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              {showDropdown && (
                <div className="absolute z-50 mt-2 w-full bg-white border border-slate-100 rounded-2xl shadow-2xl max-h-60 overflow-y-auto p-2">
                  {filteredSubjects.length === 0 ? (
                    <div className="px-4 py-8 text-center text-sm text-slate-400 font-medium italic">
                      Custom subject: "{subjectSearch}"
                    </div>
                  ) : (
                    filteredSubjects.map(s => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => selectSubject(s)}
                        className={`w-full text-left px-4 py-3.5 text-sm rounded-xl transition-all mb-1 last:mb-0 ${formData.goal === s.id ? 'bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-100' : 'text-slate-600 hover:bg-slate-50'}`}
                      >
                        {s.label}
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Level selector */}
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 ml-1">Knowledge Level</label>
              <div className="grid grid-cols-3 gap-4">
                {LEVELS.map(level => {
                  const isActive = formData.explanationStyle === level.id;
                  return (
                    <button
                      key={level.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, explanationStyle: level.id })}
                      className={`p-5 rounded-[2rem] border-2 text-center transition-all duration-300 flex flex-col items-center ${
                        isActive 
                        ? 'border-indigo-500 bg-indigo-50/50 shadow-inner scale-95' 
                        : 'border-slate-100 bg-white hover:border-slate-200 hover:translate-y-[-2px]'
                      }`}
                    >
                      <div className="text-3xl mb-3">{level.icon}</div>
                      <p className={`text-xs font-black tracking-tight ${isActive ? 'text-indigo-700' : 'text-slate-700'}`}>{level.label}</p>
                      <p className={`text-[9px] font-bold mt-1 leading-tight ${isActive ? 'text-indigo-500' : 'text-slate-400'}`}>{level.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-black text-sm rounded-2xl shadow-xl shadow-indigo-100 disabled:opacity-50 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
            >
              Generate Learning Path <Sparkles className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
