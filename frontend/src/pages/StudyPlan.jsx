import React, { useContext, useState, useEffect } from 'react';
import { ProgressContext } from '../context/ProgressContext';
import { Calendar, Target, Clock, Check, Loader2, Play, BookOpen, Sparkles, Activity, X, Plus } from 'lucide-react';
import api from '../api/api';
import FloatingCard from '../components/layout/FloatingCard';
import GlowButton from '../components/layout/GlowButton';
import GlowProgressBar from '../components/layout/GlowProgressBar';

const StudyPlan = () => {
  const { studyPlan, fetchStudyPlan, generatePlan, updateStudyPlanData } = useContext(ProgressContext);
  const [loading, setLoading] = useState(false);
  const [newTopicNames, setNewTopicNames] = useState({});

  useEffect(() => {
    fetchStudyPlan();
  }, [fetchStudyPlan]);

  if (!studyPlan || !studyPlan.days) {
    return (
      <div className="max-w-md mx-auto min-h-screen pb-12 pt-20 text-center fade-in">
        <div className="w-24 h-24 bg-indigo-50 border border-indigo-100 flex items-center justify-center rounded-[24px] mx-auto mb-8 shadow-sm">
          <Calendar className="w-10 h-10 text-indigo-500" />
        </div>
        <h2 className="text-3xl font-display font-bold text-slate-800 mb-4 tracking-tight">No Active Plan</h2>
        <p className="text-slate-500 mb-10 max-w-xs mx-auto text-sm leading-relaxed">Let AI analyze your active Roadmap and synthesize your personalized 7-day learning trajectory.</p>
        <GlowButton onClick={async () => { setLoading(true); await generatePlan(); setLoading(false); }} disabled={loading} className="px-8 py-4 font-bold mx-auto shadow-sm">
          {loading ? <Loader2 className="w-5 h-5 animate-spin mx-auto text-white" /> : 'Generate Plan'}
        </GlowButton>
      </div>
    );
  }

  const currentDay = studyPlan.days.find(d => !d.isDone)?.dayNumber || 1;
  const completedCount = studyPlan.days.filter(d => d.isDone).length;
  const masteryPercent = studyPlan.days.length > 0 ? Math.round((completedCount / studyPlan.days.length) * 100) : 0;

  const toggleDayDone = async (planId, dayNumber) => {
    if(!studyPlan) return;
    try {
      await api.patch(`/studyplan/${planId}/day/${dayNumber}`);
      fetchStudyPlan();
    } catch (err) {
      console.error(err);
    }
  };

  const handleTopicDifficulty = (dayIndex, topicIndex, newDiff) => {
    const newPlan = { ...studyPlan, days: [...studyPlan.days] };
    newPlan.days[dayIndex].topics[topicIndex].difficulty = newDiff;
    updateStudyPlanData(newPlan);
  };

  const handleTopicDelete = (dayIndex, topicIndex) => {
    const newPlan = { ...studyPlan, days: [...studyPlan.days] };
    newPlan.days[dayIndex].topics.splice(topicIndex, 1);
    updateStudyPlanData(newPlan);
  };

  const handleAddTopic = (dayIndex) => {
    const val = newTopicNames[dayIndex];
    if(!val || !val.trim()) return;
    const newPlan = { ...studyPlan, days: [...studyPlan.days] };
    if (!newPlan.days[dayIndex].topics) newPlan.days[dayIndex].topics = [];
    newPlan.days[dayIndex].topics.push({ name: val.trim(), difficulty: 'beginner' });
    updateStudyPlanData(newPlan);
    setNewTopicNames({ ...newTopicNames, [dayIndex]: '' });
  };

  return (
    <div className="max-w-2xl mx-auto min-h-screen pb-20 pt-10 px-4 fade-in">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-display font-bold text-slate-800 tracking-tight mb-1">Study Plan</h2>
          <p className="text-xs text-slate-500 tracking-widest uppercase font-bold">Personalized Trajectory</p>
        </div>
        <GlowButton 
          onClick={async () => { setLoading(true); await generatePlan(); setLoading(false); }} 
          disabled={loading}
          className="px-4 py-2 text-xs flex items-center font-bold"
        >
          {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />} 
          AI WEEKLY PLAN
        </GlowButton>
      </div>

      <FloatingCard delay={0} className="overflow-hidden p-0 relative border-slate-200 bg-white">
        
        {/* Goal Banner */}
        <div className="p-8 relative z-10 border-b border-slate-100 bg-indigo-50/50">
          <div className="flex items-start justify-between">
            <div className="pr-6">
              <h3 className="text-xl font-display font-bold text-slate-800 mb-2 leading-snug">{studyPlan.goal || 'General CS'}</h3>
              <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">Scope: 7 Days • Active Roadmap Sync</p>
            </div>
            <div className="w-14 h-14 rounded-full border-4 border-white bg-indigo-100 shadow-sm flex items-center justify-center shrink-0">
              <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-widest">D-{currentDay}</span>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="px-8 pb-8 pt-8 relative z-10">
          <div className="space-y-0 relative">
            <div className="absolute left-[11px] top-4 bottom-[20px] w-[2px] bg-slate-100 -z-10" />

            {studyPlan.days.map((day, dayIndex) => {
              const isActive = day.dayNumber === currentDay;
              
              if (isActive) {
                return (
                  <div key={day.dayNumber} className="relative bg-white border-2 border-indigo-200 shadow-sm shadow-indigo-100 p-6 rounded-2xl mb-6 ml-8">
                    <div className="absolute -left-[35px] top-6 w-4 h-4 rounded-full border-[3px] border-white bg-indigo-500 shadow-sm z-10 animate-pulse" />
                    
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-display font-bold text-slate-800 text-lg">Day {day.dayNumber}</h4>
                      <span className="text-[9px] font-bold bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-md uppercase tracking-widest">Active</span>
                    </div>
                    
                    {day.description && (
                      <p className="text-sm text-slate-500 mb-4 font-medium leading-relaxed">{day.description}</p>
                    )}

                    {/* Topics List */}
                    {day.topics && day.topics.length > 0 && (
                      <div className="space-y-3 mb-5">
                        <div className="flex items-center gap-2 text-indigo-600 mb-2">
                           <Activity className="w-3.5 h-3.5" />
                           <span className="text-[10px] font-black uppercase tracking-widest">To Learn</span>
                        </div>
                        {day.topics.map((topic, topicIdx) => (
                           <div key={topicIdx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                             <span className="text-sm font-bold text-slate-700 break-words">{topic.name}</span>
                             <div className="flex items-center gap-2 sm:ml-auto">
                               <select 
                                 value={topic.difficulty || 'beginner'}
                                 onChange={(e) => handleTopicDifficulty(dayIndex, topicIdx, e.target.value)}
                                 className="text-xs font-bold bg-white border border-slate-200 text-slate-600 rounded-md px-2 py-1.5 focus:outline-none focus:border-indigo-300"
                               >
                                 <option value="beginner">Beginner</option>
                                 <option value="intermediate">Intermediate</option>
                                 <option value="expert">Expert</option>
                               </select>
                               <button 
                                onClick={() => window.location.href=`/learn?topic=${encodeURIComponent(topic.name)}&difficulty=${topic.difficulty || 'beginner'}`}
                                title="Learn Topic"
                                className="p-1.5 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100"
                               >
                                 <BookOpen className="w-3.5 h-3.5" />
                               </button>
                               <button 
                                onClick={() => window.location.href=`/quiz?topic=${encodeURIComponent(topic.name)}&difficulty=${topic.difficulty || 'beginner'}`}
                                title="Practice Quiz"
                                className="p-1.5 bg-indigo-50 text-indigo-600 rounded-md hover:bg-indigo-100"
                               >
                                 <Play className="w-3.5 h-3.5 fill-current" />
                               </button>
                               <button 
                                onClick={() => handleTopicDelete(dayIndex, topicIdx)}
                                className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md"
                               >
                                 <X className="w-4 h-4" />
                               </button>
                             </div>
                           </div>
                        ))}
                      </div>
                    )}

                    {/* Add new topic */}
                    <div className="flex items-center gap-2 mb-6">
                      <input 
                        type="text" 
                        placeholder="Add quick topic..." 
                        value={newTopicNames[dayIndex] || ''}
                        onChange={(e) => setNewTopicNames({ ...newTopicNames, [dayIndex]: e.target.value })}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddTopic(dayIndex)}
                        className="flex-1 text-sm bg-slate-50 border border-slate-200 rounded-md px-3 py-2 outline-none focus:border-indigo-400 font-medium placeholder:text-slate-400 max-w-[200px]"
                      />
                      <button 
                        onClick={() => handleAddTopic(dayIndex)}
                        className="p-1.5 bg-indigo-50 text-indigo-600 rounded-md hover:bg-indigo-100 font-bold border border-indigo-100"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>

                    <GlowButton 
                      onClick={() => studyPlan && toggleDayDone(studyPlan._id, day.dayNumber)}
                      className="text-xs uppercase tracking-wider py-2 font-bold w-full sm:w-auto"
                    >
                      Mark Day Complete
                    </GlowButton>
                  </div>
                );
              }

              if (day.isDone) {
                return (
                  <div key={day.dayNumber} className="relative flex items-center justify-between mb-8 pl-10 group">
                    <div className="absolute left-[7px] top-1/2 -translate-y-1/2 w-[10px] h-[10px] rounded-full bg-emerald-500 z-10 ring-4 ring-white" />
                    <div>
                      <h4 className="font-bold text-slate-700 text-[15px]">Day {day.dayNumber}</h4>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
                        {day.topics?.length ? `${day.topics.length} topics covered` : day.description}
                      </p>
                    </div>
                    <div className="flex items-center text-emerald-600 text-[10px] font-bold uppercase tracking-widest bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-md">
                      <Check className="w-3.5 h-3.5 mr-1" strokeWidth={3} />
                      Verified
                    </div>
                  </div>
                );
              }

              return (
                <div key={day.dayNumber} className="relative flex flex-col mb-6 pl-10 opacity-70 cursor-default">
                  <div className="absolute left-[7px] top-[14px] -translate-y-1/2 w-[10px] h-[10px] rounded-full bg-slate-200 z-10 ring-4 ring-white" />
                  <div>
                    <h4 className="font-bold text-slate-500 text-[15px]">Day {day.dayNumber}</h4>
                  </div>
                  {day.topics && day.topics.length > 0 && (
                     <div className="mt-2 text-xs font-bold text-slate-400 flex flex-wrap gap-1">
                       {day.topics.map(t => t.name).join(' • ')}
                     </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Metrics */}
        <div className="border-t border-slate-100 p-8 bg-slate-50">
          <div className="flex justify-between items-center mb-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Weekly Progress</span>
            <span className="text-indigo-600 font-black text-sm">{masteryPercent}%</span>
          </div>
          <GlowProgressBar progress={masteryPercent} className="bg-slate-200 h-2 shadow-inner" />
        </div>
      </FloatingCard>
    </div>
  );
};

export default StudyPlan;
