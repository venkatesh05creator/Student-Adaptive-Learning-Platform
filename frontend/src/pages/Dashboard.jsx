import React, { useContext } from 'react';
import { ProgressContext } from '../context/ProgressContext';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, Legend,
  ResponsiveContainer, CartesianGrid, Cell 
} from 'recharts';
import { 
  Target, Zap, Clock, AlertCircle, TrendingUp, 
  Play, BookOpen, RotateCcw, ChevronRight, Award
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FloatingCard from '../components/layout/FloatingCard';
import GlowProgressBar from '../components/layout/GlowProgressBar';

import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { progress, analytics } = useContext(ProgressContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const overallScore = analytics?.overallScore || progress?.overallScore || 0;
  
  // Calculate stats for top cards if analytics not yet loaded
  const accuracy = analytics?.accuracyTrend?.length > 0 
    ? Math.round(analytics.accuracyTrend.reduce((acc, h) => acc + h.accuracy, 0) / analytics.accuracyTrend.length)
    : 0;
  
  const timeSpent = "2h 45m"; // Mock for now, could be aggregated from analytics

  const topicData = progress?.topicStats?.length > 0 
    ? progress.topicStats.map(s => ({
        topic: s.topic,
        beginnerScore: Math.round(s.beginner?.avgScore || 0),
        intermediateScore: Math.round(s.intermediate?.avgScore || 0),
        expertScore: Math.round(s.expert?.avgScore || 0)
      }))
    : [{ topic: 'No Data', beginnerScore: 0, intermediateScore: 0, expertScore: 0 }];

  const progressData = analytics?.accuracyTrend?.length > 0
    ? analytics.accuracyTrend.map(h => ({
        day: new Date(h.date).toLocaleDateString('en-US', { weekday: 'short' }),
        score: h.score,
        accuracy: h.accuracy
      }))
    : Array.from({length: 7}).map((_, i) => ({ day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i], score: 0 }));

  const weakAreas = analytics?.weakTopics || [];
  const recommendations = analytics?.recommendations || [];
  
  // Sort weak tiers by lowest score
  weakAreas.sort((a, b) => a.avgScore - b.avgScore);

  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-24 fade-in pt-4 px-4 sm:px-6">
      
      {/* ── SECTION 1: TOP SUMMARY CARDS ── */}
      <h2 className="text-2xl font-black text-slate-800 tracking-tight mb-2">Performance Analytics</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FloatingCard className="p-6 bg-gradient-to-br from-indigo-50 to-white border border-indigo-100/50 shadow-sm rounded-3xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] font-black text-indigo-400 uppercase tracking-widest">Score</span>
            <div className="p-2.5 bg-indigo-100 rounded-xl text-indigo-600 shadow-inner">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-3">
            <h2 className="text-5xl font-black text-slate-800 tracking-tighter">{overallScore}</h2>
            <span className="text-xs font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-md">↑ 12%</span>
          </div>
        </FloatingCard>

        <FloatingCard className="p-6 bg-gradient-to-br from-purple-50 to-white border border-purple-100/50 shadow-sm rounded-3xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] font-black text-purple-400 uppercase tracking-widest">Accuracy %</span>
            <div className="p-2.5 bg-purple-100 rounded-xl text-purple-600 shadow-inner">
              <Target className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-3">
            <h2 className="text-5xl font-black text-slate-800 tracking-tighter">{accuracy}<span className="text-3xl text-slate-400">%</span></h2>
            <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-md">Stable</span>
          </div>
        </FloatingCard>

        <FloatingCard className="p-6 bg-gradient-to-br from-blue-50 to-white border border-blue-100/50 shadow-sm rounded-3xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] font-black text-blue-400 uppercase tracking-widest">Time Spent</span>
            <div className="p-2.5 bg-blue-100 rounded-xl text-blue-600 shadow-inner">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-3">
            <h2 className="text-4xl font-black text-slate-800 tracking-tighter mt-1">{timeSpent}</h2>
            <span className="text-xs font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded-md">Active</span>
          </div>
        </FloatingCard>
      </div>

      {/* ── SECTION 2: ANALYTICS (GRAPHS) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Topic-wise Performance Bar Chart */}
        <FloatingCard className="p-8 shadow-sm border border-slate-100 rounded-3xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-black text-slate-800 tracking-tight">Topic Performance</h3>
              <p className="text-sm text-slate-400 font-medium mt-1">Difficulty isolation analysis</p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topicData} margin={{ left: -20, right: 10, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="topic" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 500}} domain={[0, 100]} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '16px', border: '1px solid #f1f5f9', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: "20px", fontSize: "12px", fontWeight: "bold" }} />
                <Bar dataKey="beginnerScore" fill="#34d399" radius={[4, 4, 0, 0]} barSize={12} name="Beginner" />
                <Bar dataKey="intermediateScore" fill="#818cf8" radius={[4, 4, 0, 0]} barSize={12} name="Intermediate" />
                <Bar dataKey="expertScore" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={12} name="Expert" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </FloatingCard>

        {/* Progress Timeline Line Chart */}
        <FloatingCard className="p-8 shadow-sm border border-slate-100 rounded-3xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-black text-slate-800 tracking-tight">Progress Over Time</h3>
              <p className="text-sm text-slate-400 font-medium mt-1">Score trajectory over the last 7 days</p>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
              <TrendingUp className="w-4 h-4" />
              <span className="text-[10px] font-black tracking-widest uppercase">Progressing</span>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={progressData} margin={{ right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 500}} />
                <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: '1px solid #f1f5f9', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Line 
                    type="monotone" 
                    dataKey="accuracy" 
                    stroke="#8b5cf6" 
                    strokeWidth={4} 
                    dot={{ r: 5, fill: '#8b5cf6', strokeWidth: 3, stroke: '#fff' }}
                    activeDot={{ r: 8, strokeWidth: 0, fill: '#6366f1' }}
                    name="Accuracy %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </FloatingCard>
      </div>

      {/* ── SECTION 3: WEAK AREAS & RECOMMENDATIONS ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Weak Area Detection */}
        <div className="space-y-4">
          <h2 className="text-2xl font-black text-slate-800 tracking-tight mb-2">Weak Area Detection</h2>
          <FloatingCard className="p-8 shadow-sm border border-slate-100 rounded-3xl min-h-[400px]">
            <div className="space-y-5">
              {weakAreas.slice(0, 3).map((weak, i) => (
                <div key={i} className="p-5 bg-white rounded-2xl border-2 border-slate-100/70 shadow-sm hover:border-red-200 hover:shadow-md transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-base font-black text-slate-800 tracking-tight">{weak.topic}</h4>
                      <p className="text-xs text-red-500 font-bold mb-2 uppercase tracking-tight">{weak.reason}</p>
                      <div className="flex gap-2">
                        <span className="inline-block px-2.5 py-1 text-[10px] border font-black uppercase tracking-widest rounded-md bg-slate-50 text-slate-500">
                          {weak.lastActivity ? new Date(weak.lastActivity).toLocaleDateString() : 'Recently'}
                        </span>
                      </div>
                    </div>
                    <button onClick={() => navigate(`/learn?topic=${encodeURIComponent(weak.topic)}`)} className="px-4 py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl text-xs font-black shadow-md shadow-red-200 hover:shadow-lg transition-all active:scale-95">
                      Review Topic
                    </button>
                  </div>
                </div>
              ))}
              {weakAreas.length === 0 && (
                <div className="p-12 border-2 border-dashed border-slate-200 rounded-2xl text-center">
                  <p className="text-base text-slate-500 font-bold">No critical gaps identified.</p>
                  <p className="text-sm text-slate-400 font-medium mt-1">Keep up the great work!</p>
                </div>
              )}
            </div>
          </FloatingCard>
        </div>

        {/* Personalized Recommendations */}
        <div className="space-y-4">
          <h2 className="text-2xl font-black text-slate-800 tracking-tight mb-2">Learning Recommendations</h2>
          <FloatingCard className="p-8 shadow-sm border border-slate-100 rounded-3xl min-h-[400px]">
            <div className="space-y-5">
              {recommendations.map((rec, i) => (
                <div key={i} className="flex items-center justify-between p-5 bg-gradient-to-br from-indigo-50/50 to-white border-2 border-indigo-50 rounded-2xl hover:border-indigo-200 hover:shadow-md transition-all group">
                  <div className="flex items-center gap-5">
                    <div className="p-3.5 bg-white rounded-xl text-indigo-500 shadow-sm border border-indigo-100 group-hover:scale-110 transition-transform">
                      {rec.type === 'LEVEL_UP' ? <TrendingUp className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
                    </div>
                    <div className="max-w-[200px]">
                      <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">{rec.type.replace('_', ' ')}</p>
                      <h4 className="text-sm font-black text-slate-800 tracking-tight truncate">{rec.topic}</h4>
                      <p className="text-[10px] text-slate-500 font-medium mt-1 leading-tight">{rec.message}</p>
                    </div>
                  </div>
                  <button onClick={() => navigate(`/learn?topic=${encodeURIComponent(rec.topic)}`)} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black shadow-md shadow-indigo-200 transition-all active:scale-95 text-center px-4">
                    Action
                  </button>
                </div>
              ))}
              {recommendations.length === 0 && (
                <div className="p-12 border-2 border-dashed border-slate-200 rounded-2xl text-center">
                  <p className="text-base text-slate-500 font-bold">No recommendations yet.</p>
                  <p className="text-sm text-slate-400 font-medium mt-1">Start a quiz to get personalized tips!</p>
                </div>
              )}
            </div>
          </FloatingCard>
        </div>
      </div>

      {/* ── SECTION 4: REVISION REMINDERS ── */}
      <div className="space-y-4 max-w-4xl mx-auto pt-4">
        <h2 className="text-2xl font-black text-slate-800 tracking-tight mb-2">Revision Reminders</h2>
        <FloatingCard className="p-8 shadow-sm border border-slate-100 rounded-3xl">
          <div className="divide-y-2 divide-slate-50">
            {[
              { topic: 'HashMap Internals', last: '3 days ago', overdue: true },
              { topic: 'OS Process Lifecycle', last: '5 days ago', overdue: true },
              { topic: 'CSS Flexbox & Grid', last: '2 days ago', overdue: false }
            ].map((item, i) => (
              <div key={i} className="py-5 flex items-center justify-between first:pt-0 last:pb-0">
                <div className="flex items-center gap-4">
                  <div className={`w-3 h-3 rounded-full shadow-sm ${item.overdue ? 'bg-red-500 shadow-red-200 animate-pulse' : 'bg-emerald-500 shadow-emerald-200'}`} />
                  <div>
                    <h4 className="text-base font-black text-slate-800 tracking-tight">{item.topic}</h4>
                    <p className="text-xs text-slate-400 font-bold mt-1">Last studied: {item.last}</p>
                  </div>
                  {item.overdue && (
                    <span className="ml-3 px-2.5 py-1 bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-widest rounded-lg">
                      Overdue
                    </span>
                  )}
                </div>
                <button className={`px-5 py-2.5 rounded-xl text-xs font-black transition-all active:scale-95 ${item.overdue ? 'bg-slate-800 text-white hover:bg-slate-900 shadow-md shadow-slate-200' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}>
                  {item.overdue ? 'Revise Now' : 'Review Again'}
                </button>
              </div>
            ))}
          </div>
        </FloatingCard>
      </div>

    </div>
  );
};

export default Dashboard;

