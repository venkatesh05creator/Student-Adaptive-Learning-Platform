import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Loader2, Eye, EyeOff, BrainCircuit, CheckCircle2, Search, X } from 'lucide-react';

// ── Full subject list (organised by category) ──
const SUBJECT_CATEGORIES = [
  {
    category: 'Computer Science',
    subjects: [
      { id: 'dsa', label: 'Data Structures & Algorithms' },
      { id: 'os', label: 'Operating Systems' },
      { id: 'dbms', label: 'Database Management Systems' },
      { id: 'cn', label: 'Computer Networks' },
      { id: 'se', label: 'Software Engineering' },
      { id: 'oops', label: 'Object-Oriented Programming' },
      { id: 'compiler', label: 'Compiler Design' },
      { id: 'toc', label: 'Theory of Computation' },
      { id: 'coa', label: 'Computer Organisation & Architecture' },
      { id: 'distributed', label: 'Distributed Systems' },
    ]
  },
  {
    category: 'Programming',
    subjects: [
      { id: 'python', label: 'Python Programming' },
      { id: 'java', label: 'Java Programming' },
      { id: 'cpp', label: 'C++ Programming' },
      { id: 'javascript', label: 'JavaScript / TypeScript' },
      { id: 'rust', label: 'Rust' },
      { id: 'golang', label: 'Go (Golang)' },
    ]
  },
  {
    category: 'Web & Mobile',
    subjects: [
      { id: 'react', label: 'React.js' },
      { id: 'nodejs', label: 'Node.js & Express' },
      { id: 'nextjs', label: 'Next.js' },
      { id: 'angular', label: 'Angular' },
      { id: 'vue', label: 'Vue.js' },
      { id: 'flutter', label: 'Flutter / Dart' },
      { id: 'reactnative', label: 'React Native' },
    ]
  },
  {
    category: 'AI / ML',
    subjects: [
      { id: 'ml', label: 'Machine Learning' },
      { id: 'dl', label: 'Deep Learning' },
      { id: 'nlp', label: 'Natural Language Processing' },
      { id: 'cv', label: 'Computer Vision' },
      { id: 'genai', label: 'Generative AI & LLMs' },
      { id: 'rl', label: 'Reinforcement Learning' },
    ]
  },
  {
    category: 'Data & Cloud',
    subjects: [
      { id: 'sql', label: 'SQL & Databases' },
      { id: 'nosql', label: 'MongoDB / NoSQL' },
      { id: 'aws', label: 'AWS Cloud' },
      { id: 'docker', label: 'Docker & Kubernetes' },
      { id: 'devops', label: 'DevOps & CI/CD' },
    ]
  },
  {
    category: 'Mathematics',
    subjects: [
      { id: 'dm', label: 'Discrete Mathematics' },
      { id: 'la', label: 'Linear Algebra' },
      { id: 'prob', label: 'Probability & Statistics' },
      { id: 'calc', label: 'Calculus' },
    ]
  },
];

const ALL_SUBJECTS = SUBJECT_CATEGORIES.flatMap(c => c.subjects);

const LEVELS = [
  { id: 'beginner',     label: 'Beginner',     desc: 'New to this topic',         icon: '🌱', color: 'emerald' },
  { id: 'intermediate', label: 'Intermediate',  desc: 'Know the basics, go deeper', icon: '🚀', color: 'indigo'  },
  { id: 'advanced',     label: 'Advanced',      desc: 'Master advanced concepts',   icon: '⚡', color: 'violet'  },
];

const Login = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [onboarding, setOnboarding] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [subjectSearch, setSubjectSearch] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    goal: '',           // subject id
    goalLabel: '',      // subject display label
    explanationStyle: 'beginner',
  });

  const [loadingLocal, setLoadingLocal] = useState(false);
  const [error, setError] = useState('');

  const { login, register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setLoadingLocal(true);
    setError('');
    try {
      if (activeTab === 'login') {
        await login(formData.email, formData.password);
        navigate('/');
      } else {
        // Direct registration for signup
        await register({
          name: formData.name,
          email: formData.email,
          password: formData.password
        });
        // After signup, automatically log them in
        await login(formData.email, formData.password);
        navigate('/');
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Authentication failed.');
    } finally {
      setLoadingLocal(false);
    }
  };

  const inputBase = "w-full bg-white border-2 border-slate-200 rounded-xl text-slate-800 px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-400 shadow-sm";

  // ── MAIN LOGIN/SIGNUP SCREEN ──
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-[2rem] shadow-2xl border border-white/50 overflow-hidden relative">
        {/* Top Accent Line */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500" />
        
        <div className="p-10">
          {/* Header */}
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-4 shadow-xl shadow-indigo-200">
              <BrainCircuit className="text-white w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
              {activeTab === 'login' ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-sm text-slate-500 font-medium mt-1">
              {activeTab === 'login' ? 'Enter your details to access MemX' : 'Start your personalized learning journey'}
            </p>
          </div>

          {error && (
            <div className="mb-6 text-sm font-semibold text-red-600 bg-red-50 border border-red-100 p-4 rounded-xl text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-5">
            {activeTab === 'signup' && (
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">Full Name</label>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} className={inputBase} placeholder="John Doe" />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">Email Address</label>
              <input required type="email" name="email" value={formData.email} onChange={handleChange} className={inputBase} placeholder="name@example.com" />
            </div>

            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Password</label>
                {activeTab === 'login' && (
                  <a href="#" className="text-xs font-bold text-indigo-500 hover:text-indigo-700 transition-colors">Forgot?</a>
                )}
              </div>
              <input required minLength={6} type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleChange} className={inputBase} placeholder="••••••••" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-[38px] text-slate-400 hover:text-indigo-500 transition-colors">
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <button
              type="submit"
              disabled={loadingLocal}
              className="w-full mt-4 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-black text-sm rounded-xl shadow-xl shadow-indigo-200 disabled:opacity-60 transition-all active:scale-[0.98] flex items-center justify-center"
            >
              {loadingLocal 
                ? <Loader2 className="w-5 h-5 animate-spin" /> 
                : (activeTab === 'login' ? 'Sign In' : 'Create Account')
              }
            </button>
          </form>

          <div className="my-8 flex items-center gap-4">
            <div className="h-px bg-slate-100 flex-1" />
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">or login with</span>
            <div className="h-px bg-slate-100 flex-1" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button type="button" className="flex items-center justify-center gap-3 py-3 bg-white border-2 border-slate-100 rounded-xl hover:border-indigo-100 hover:bg-slate-50 transition-all font-bold text-slate-700 text-sm shadow-sm">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
              Google
            </button>
            <button type="button" className="flex items-center justify-center gap-3 py-3 bg-white border-2 border-slate-100 rounded-xl hover:border-indigo-100 hover:bg-slate-50 transition-all font-bold text-slate-700 text-sm shadow-sm">
              <img src="https://www.svgrepo.com/show/512317/github-142.svg" className="w-5 h-5" alt="GitHub" />
              GitHub
            </button>
          </div>

          <div className="mt-10 text-center">
            <p className="text-sm font-medium text-slate-500">
              {activeTab === 'login' ? "Don't have an account? " : "Already have an account? "}
              <button 
                onClick={() => { setActiveTab(activeTab === 'login' ? 'signup' : 'login'); setError(''); }}
                className="font-black text-indigo-600 hover:text-indigo-800 transition-colors"
                type="button"
              >
                {activeTab === 'login' ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
