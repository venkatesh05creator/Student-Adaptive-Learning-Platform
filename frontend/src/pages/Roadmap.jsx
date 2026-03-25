import React, { useContext, useState } from 'react';
import { ProgressContext } from '../context/ProgressContext';
import { 
  MapPin, Lock, Check, CircleDot, Navigation, 
  ChevronRight, BrainCircuit, Book, Activity, Clock, ChevronDown, ChevronUp, Play, X, Plus, Sparkles, Loader2
} from 'lucide-react';
import FloatingCard from '../components/layout/FloatingCard';
import GlowButton from '../components/layout/GlowButton';
import GlowProgressBar from '../components/layout/GlowProgressBar';

const Roadmap = () => {
  const { roadmap, updateRoadmapData, generateRoadmapModule } = useContext(ProgressContext);
  const [expandedNode, setExpandedNode] = useState(null);
  const [newTopicNames, setNewTopicNames] = useState({});
  const [generatingWeek, setGeneratingWeek] = useState(null);

  if (!roadmap || !roadmap.weeks || roadmap.weeks.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center mt-20 fade-in px-6">
        <FloatingCard delay={0} className="py-20 flex flex-col items-center bg-white border-slate-200 shadow-sm rounded-[3rem]">
          <div className="w-20 h-20 bg-indigo-50 border border-indigo-100 rounded-[28px] flex items-center justify-center mb-6 shadow-sm">
            <Navigation className="w-8 h-8 text-indigo-400" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 tracking-tight mb-2">Initialize Your Path</h3>
          <p className="text-sm text-slate-500 font-medium max-w-[250px] mb-8">Select a focus subject in your profile to generate your personalized AI learning roadmap.</p>
          <GlowButton onClick={() => window.location.href='/profile'} className="px-8 py-3 text-xs uppercase tracking-widest">Setup Profile</GlowButton>
        </FloatingCard>
      </div>
    );
  }

  const completedCount = roadmap.weeks.filter(n => n.status === 'completed').length;
  const totalCount = roadmap.weeks.length;
  const masteryPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const handleTopicDelete = (weekIndex, topicIndex) => {
    const newRoadmap = { ...roadmap, weeks: [...roadmap.weeks] };
    const newTopics = [...newRoadmap.weeks[weekIndex].topics];
    newTopics.splice(topicIndex, 1);
    newRoadmap.weeks[weekIndex].topics = newTopics;
    updateRoadmapData(newRoadmap);
  };

  const handleTopicDifficulty = (weekIndex, topicIndex, newDiff) => {
    const newRoadmap = { ...roadmap, weeks: [...roadmap.weeks] };
    const newTopics = [...newRoadmap.weeks[weekIndex].topics];
    newTopics[topicIndex].difficulty = newDiff;
    newRoadmap.weeks[weekIndex].topics = newTopics;
    updateRoadmapData(newRoadmap);
  };

  const handleAddTopic = (weekIndex) => {
    const val = newTopicNames[weekIndex];
    if(!val || !val.trim()) return;
    const newRoadmap = { ...roadmap, weeks: [...roadmap.weeks] };
    newRoadmap.weeks[weekIndex].topics.push({ name: val.trim(), difficulty: 'beginner', isCompleted: false });
    updateRoadmapData(newRoadmap);
    setNewTopicNames({ ...newTopicNames, [weekIndex]: '' });
  };

  const handleAutoGenerate = async (weekIndex, weekTitle) => {
    setGeneratingWeek(weekIndex);
    const newModule = await generateRoadmapModule(roadmap.subject, weekTitle);
    if(newModule) {
      const newRoadmap = { ...roadmap, weeks: [...roadmap.weeks] };
      newRoadmap.weeks[weekIndex] = { ...newRoadmap.weeks[weekIndex], ...newModule };
      updateRoadmapData(newRoadmap);
    }
    setGeneratingWeek(null);
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-4 sm:px-6 fade-in">
      <FloatingCard delay={0} className="p-0 overflow-hidden shadow-sm border border-slate-100/60 rounded-[2rem] bg-white flex flex-col">
        
        {/* Header Section */}
        <div className="p-10 pb-8 bg-gradient-to-br from-indigo-50 to-white border-b border-indigo-50 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 p-4 opacity-5 pointer-events-none">
             <Navigation className="w-48 h-48 rotate-12 text-indigo-900" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 bg-indigo-100 text-indigo-600 rounded-md text-[10px] font-black uppercase tracking-widest">
                Learning Path
              </span>
              <span className="px-2.5 py-1 bg-slate-100 text-slate-500 rounded-md text-[10px] font-black uppercase tracking-widest">
                {(roadmap.level || 'BEGINNER')}
              </span>
            </div>
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">
              {roadmap.weeks[0] ? `${roadmap.subject || 'Learning'} Roadmap` : 'My Roadmap'}
            </h2>
            <div className="mt-4 flex items-center gap-3">
               <div className="text-xs font-bold text-slate-500">
                 <strong className="text-indigo-600 font-black">{completedCount}</strong> of <strong className="text-slate-800 font-black">{totalCount}</strong> Modules Completed
               </div>
            </div>
          </div>
        </div>

        {/* Timeline Content */}
        <div className="px-10 pt-10 pb-12 bg-white">
          <div className="relative">
            {/* Main Vertical Stem */}
            <div className="absolute left-[17px] top-6 bottom-6 w-1 bg-slate-100 rounded-full overflow-hidden">
               <div className="w-full bg-indigo-500 rounded-full transition-all duration-1000" style={{ height: `${masteryPercent}%` }} />
            </div>
            
            <div className="space-y-12">
              {roadmap.weeks.map((node, i) => {
                const isCompleted = node.status === 'completed';
                const isActive = node.status === 'inProgress';
                const isLocked = node.status === 'locked';
                const isExpanded = expandedNode === i;

                return (
                  <div key={i} className={`relative flex gap-8 group transition-all duration-300 ${isLocked ? 'opacity-50 grayscale-[50%]' : 'opacity-100'}`}>
                    
                    {/* Node Circle */}
                    <div className={`relative z-10 w-10 h-10 shrink-0 rounded-full flex items-center justify-center border-4 bg-white transition-all duration-300 ${
                      isCompleted ? 'border-indigo-500 text-indigo-500 shadow-md shadow-indigo-100' :
                      isActive ? 'border-indigo-600 text-indigo-600 scale-110 shadow-lg shadow-indigo-200 ring-4 ring-indigo-50' :
                      'border-slate-200 text-slate-300'
                    }`}>
                      {isCompleted && <Check className="w-5 h-5" strokeWidth={3} />}
                      {isActive && <CircleDot className="w-5 h-5 animate-pulse" strokeWidth={3} />}
                      {isLocked && <Lock className="w-4 h-4" />}
                    </div>

                    {/* Step Card */}
                    <div 
                      onClick={() => (!isLocked && !isExpanded) && setExpandedNode(i)}
                      className={`flex-1 p-6 rounded-[1.5rem] border transition-all duration-300 ${!isExpanded && !isLocked ? 'cursor-pointer hover:border-indigo-300 hover:shadow-sm' : ''} ${
                        isActive && !isExpanded ? 'bg-indigo-50/30 border-indigo-200 shadow-md' : 
                        isCompleted && !isExpanded ? 'bg-white border-slate-200' :
                        isExpanded ? 'bg-white border-indigo-200 shadow-sm' :
                        'bg-slate-50 border-slate-100'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                         <div className="flex flex-col gap-1 w-full pr-4">
                            <span className={`text-[11px] font-black uppercase tracking-widest ${
                              isActive ? 'text-indigo-600' : isCompleted ? 'text-indigo-400' : 'text-slate-400'
                            }`}>
                              Module {node.weekNumber || (i + 1)}
                            </span>
                            <h4 className={`text-lg font-black tracking-tight ${isLocked ? 'text-slate-500' : 'text-slate-800'}`}>
                              {node.title}
                            </h4>
                         </div>
                         <div className="flex flex-col items-end gap-2 shrink-0">
                            {(isActive || isCompleted) && !isExpanded && (
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  window.location.href=`/quiz?topic=${encodeURIComponent(node.topics[0]?.name || node.title)}&difficulty=${node.topics[0]?.difficulty || 'beginner'}`;
                                }}
                                className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-[10px] font-black shadow-sm hover:bg-indigo-700 active:scale-95 transition-all mt-1"
                              >
                                <Play className="w-3 h-3 fill-current" /> QUIZ
                              </button>
                            )}
                         </div>
                      </div>
                      
                      {/* Expanded Content */}
                      {!isLocked && (
                        <div className={`overflow-hidden transition-all duration-500 w-full ${isExpanded ? 'max-h-[2000px] mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
                          
                          {node.description && (
                            <p className="text-sm font-medium text-slate-500 leading-relaxed mb-5">
                              {node.description}
                            </p>
                          )}

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
                            {/* Topics & Difficulty (Editable) */}
                            <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm col-span-1 md:col-span-2">
                               <div className="flex items-center justify-between mb-4">
                                 <div className="flex items-center gap-2 text-indigo-600">
                                   <Activity className="w-4 h-4" />
                                   <span className="text-[10px] font-black uppercase tracking-widest">Topics to Master</span>
                                 </div>
                                 <button
                                   onClick={(e) => { e.stopPropagation(); handleAutoGenerate(i, node.title); }}
                                   disabled={generatingWeek === i}
                                   className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 text-purple-600 rounded-lg text-[10px] font-black shadow-sm hover:bg-purple-100 active:scale-95 transition-all border border-purple-100 disabled:opacity-50"
                                 >
                                   {generatingWeek === i ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                                   AUTO GENERATE
                                 </button>
                               </div>

                               <ul className="space-y-3 mb-4">
                                 {node.topics && node.topics.map((topic, idx) => (
                                   <li key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 relative group">
                                     <div className="flex items-center gap-3">
                                       <div className={`w-2 h-2 rounded-full mt-0.5 shrink-0 ${topic.isCompleted ? 'bg-emerald-400' : 'bg-indigo-400'}`} />
                                       <span className="text-sm font-bold text-slate-700 leading-snug">{topic.name}</span>
                                     </div>
                                     <div className="flex items-center gap-2 sm:ml-auto">
                                       <select 
                                         value={topic.difficulty}
                                         onChange={(e) => handleTopicDifficulty(i, idx, e.target.value)}
                                         className="text-xs font-bold bg-white border border-slate-200 text-slate-600 rounded-lg px-2 py-1.5 focus:outline-none focus:border-indigo-300"
                                       >
                                         <option value="beginner">Beginner</option>
                                         <option value="intermediate">Intermediate</option>
                                         <option value="expert">Expert</option>
                                       </select>
                                       
                                       <button 
                                        onClick={(e) => { e.stopPropagation(); window.location.href=`/quiz?topic=${encodeURIComponent(topic.name)}&difficulty=${topic.difficulty}`; }}
                                        className="p-1.5 bg-indigo-50 text-indigo-600 rounded-md hover:bg-indigo-100 transition-colors"
                                        title="Take Quiz"
                                       >
                                         <Play className="w-3.5 h-3.5 fill-current" />
                                       </button>

                                       <button 
                                        onClick={(e) => { e.stopPropagation(); handleTopicDelete(i, idx); }}
                                        className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                                        title="Remove Topic"
                                       >
                                         <X className="w-4 h-4" />
                                       </button>
                                     </div>
                                   </li>
                                 ))}
                               </ul>

                               {/* Add new topic */}
                               <div className="flex items-center gap-2 mt-2">
                                 <input 
                                   type="text" 
                                   placeholder="Add new topic..." 
                                   value={newTopicNames[i] || ''}
                                   onChange={(e) => setNewTopicNames({ ...newTopicNames, [i]: e.target.value })}
                                   onKeyDown={(e) => e.key === 'Enter' && handleAddTopic(i)}
                                   className="flex-1 text-sm bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 outline-none focus:border-indigo-400 transition-all font-medium placeholder:text-slate-400"
                                 />
                                 <button 
                                   onClick={(e) => { e.stopPropagation(); handleAddTopic(i); }}
                                   className="p-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors font-bold text-xs flex items-center gap-1 border border-indigo-100"
                                 >
                                   <Plus className="w-4 h-4" /> ADD
                                 </button>
                               </div>
                            </div>

                            {/* Resources */}
                            {node.resources && node.resources.length > 0 && (
                              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 col-span-1 md:col-span-2">
                                 <div className="flex items-center gap-2 mb-3 text-slate-600">
                                   <Book className="w-4 h-4" />
                                   <span className="text-[10px] font-black uppercase tracking-widest">Resources</span>
                                 </div>
                                 <div className="flex flex-wrap gap-2">
                                   {node.resources.map((res, idx) => (
                                     <div key={idx} className="text-[10px] font-bold bg-white text-slate-600 px-3 py-1.5 rounded-lg border border-slate-200 flex items-center gap-1.5 shadow-sm">
                                        <Navigation className="w-3 h-3 text-indigo-400" /> {res}
                                     </div>
                                   ))}
                                 </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {!isLocked && (
                        <div 
                           className={`mt-4 flex items-center justify-between border-t border-slate-100/60 pt-4 transition-all ${isActive ? 'border-indigo-100' : ''} cursor-pointer`}
                           onClick={(e) => { e.stopPropagation(); setExpandedNode(isExpanded ? null : i); }}
                        >
                           <div className="flex items-center gap-4">
                             {node.estimatedTime && (
                               <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 bg-slate-50 px-2.5 py-1 rounded-md">
                                 <Clock className="w-3 h-3" /> {node.estimatedTime}
                               </div>
                             )}
                           </div>
                           <div className="flex items-center gap-1.5 text-[10px] font-black text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition-colors">
                              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                              {isExpanded ? 'COLLAPSE' : 'EDIT MODULE'}
                           </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Trajectory */}
        <div className="px-10 py-8 bg-slate-50 border-t border-slate-100 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-black text-slate-800 tracking-tight block">Overall Trajectory</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Keep going!</span>
            </div>
            <span className="text-indigo-600 font-black text-lg">{masteryPercent}%</span>
          </div>
          <GlowProgressBar progress={masteryPercent} className="bg-slate-200 h-3 shadow-inner" />
        </div>
      </FloatingCard>
    </div>
  );
};

export default Roadmap;
