import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { Loader2, ArrowLeft, Search, Lightbulb, ThumbsUp, ThumbsDown, Sparkles } from 'lucide-react';
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';
import FloatingCard from '../components/layout/FloatingCard';
import GlowButton from '../components/layout/GlowButton';
import GlowBadge from '../components/layout/GlowBadge';
import { useLocation } from 'react-router-dom';

const Learn = () => {
  const location = useLocation();
  const [topicQuery, setTopicQuery] = useState('');
  const [style, setStyle] = useState('beginner');
  const [explanation, setExplanation] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (explanation && explanation.codeExample) {
      Prism.highlightAll();
    }
  }, [explanation]);

  const handleExplain = async (e, forceStyle, directTopic) => {
    if (e) e.preventDefault();
    const finalTopic = directTopic || topicQuery;
    if (!finalTopic.trim()) return;

    const reqStyle = forceStyle || style;
    setStyle(reqStyle);
    
    setLoading(true);
    setExplanation(null);
    try {
      const res = await api.post('/explain', { topic: finalTopic, style: reqStyle });
      setExplanation(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlTopic = params.get('topic');
    const urlDiff = params.get('difficulty');
    
    // Only auto-trigger once if we haven't already generated the explanation for this topic
    if (urlTopic && urlTopic !== topicQuery && !explanation) {
      setTopicQuery(urlTopic);
      if (urlDiff) setStyle(urlDiff === 'expert' ? 'advanced' : urlDiff);
      handleExplain(null, urlDiff === 'expert' ? 'advanced' : urlDiff, urlTopic);
    }
  }, [location.search]);

  return (
    <div className="max-w-3xl mx-auto min-h-screen fade-in pb-20">
      
      {!explanation && !loading && (
        <FloatingCard delay={0} className="p-10 flex flex-col items-center mt-20 relative overflow-hidden bg-white">
          <div className="w-20 h-20 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center justify-center mb-8 relative z-10 shadow-sm">
            <Sparkles className="w-10 h-10 text-indigo-500" />
          </div>
          <h2 className="text-4xl font-display font-bold text-slate-800 mb-4 tracking-tight relative z-10">Learn Topic</h2>
          <p className="text-slate-500 mb-10 text-center text-sm font-medium tracking-wide max-w-sm relative z-10">
            Tell the AI exactly what you want to learn. It will adapt to your preferred style.
          </p>
          
          <form onSubmit={handleExplain} className="w-full max-w-lg relative z-10 group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-indigo-500 transition-colors" />
            <input 
              type="text" 
              value={topicQuery}
              onChange={e => setTopicQuery(e.target.value)}
              placeholder="e.g. Recursion, SQL Joins..."
              className="w-full bg-slate-50 text-slate-800 border-2 border-slate-200 rounded-2xl py-4 pl-14 pr-[120px] focus:outline-none focus:border-indigo-500 placeholder-slate-400 font-medium text-[15px] transition-all"
            />
            <GlowButton type="submit" className="absolute top-2 right-2 bottom-2 px-6 py-0 uppercase tracking-widest text-xs font-bold">
              Learn
            </GlowButton>
          </form>
        </FloatingCard>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center h-[60vh] text-slate-500 fade-in">
          <Loader2 className="w-10 h-10 animate-spin text-indigo-500 mb-4" />
          <p className="text-sm font-bold uppercase tracking-widest text-indigo-500">Generating Knowledge...</p>
        </div>
      )}

      {explanation && !loading && (
        <FloatingCard delay={0} className="p-0 overflow-hidden fade-in bg-white border-slate-200 shadow-sm">
          
          {/* Header */}
          <div className="px-8 py-6 flex items-center border-b border-slate-100 bg-slate-50 relative z-10 rounded-t-3xl">
            <button onClick={() => setExplanation(null)} className="p-2 -ml-3 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-xl transition-colors absolute left-8">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="text-2xl font-display font-medium text-slate-800 mx-auto w-fit tracking-tight">{topicQuery}</h2>
          </div>

          {/* Segmented Toggle */}
          <div className="px-8 py-6 bg-white">
            <div className="bg-slate-100 p-1.5 rounded-xl flex border border-slate-200 shadow-sm">
              <button 
                onClick={() => setStyle('beginner')}
                className={`flex-1 py-2.5 text-xs uppercase tracking-widest font-bold rounded-lg transition-all ${style === 'beginner' ? 'bg-white text-emerald-600 shadow-sm border border-emerald-200' : 'text-slate-500 hover:text-slate-700 border border-transparent'}`}
              >
                Beginner
              </button>
              <button 
                onClick={() => setStyle('intermediate')}
                className={`flex-1 py-2.5 text-xs uppercase tracking-widest font-bold rounded-lg transition-all ${style === 'intermediate' ? 'bg-white text-indigo-600 shadow-sm border border-indigo-200' : 'text-slate-500 hover:text-slate-700 border border-transparent'}`}
              >
                Intermediate
              </button>
              <button 
                onClick={() => setStyle('advanced')}
                className={`flex-1 py-2.5 text-xs uppercase tracking-widest font-bold rounded-lg transition-all ${style === 'advanced' ? 'bg-white text-rose-600 shadow-sm border border-rose-200' : 'text-slate-500 hover:text-slate-700 border border-transparent'}`}
              >
                Advanced
              </button>
            </div>
          </div>

          <div className="px-8 pb-10 text-[15px] space-y-8 text-slate-600">
            
            {/* Explanation Main Text */}
            <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl flex items-start space-x-4 text-slate-800 shadow-sm">
              <Sparkles className="w-6 h-6 shrink-0 mt-0.5 text-blue-500" />
              <div className="leading-relaxed font-medium">
                {explanation.explanation}
              </div>
            </div>

            {/* Steps Section (Dynamic) */}
            {explanation.steps && explanation.steps.length > 0 && (
              <div>
                <h3 className="font-display font-bold text-slate-800 text-lg mb-5 tracking-tight">How it works</h3>
                <div className="space-y-4">
                  {explanation.steps.map((step, idx) => (
                    <div key={idx} className="flex items-center space-x-4 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                      <span className="w-8 h-8 flex items-center justify-center bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold rounded-xl shadow-sm">{idx + 1}</span>
                      <p><strong className="text-slate-800">{step.title}</strong> <span className="text-slate-400 px-2">→</span> {step.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Example with Code */}
            {explanation.codeExample && (
              <div>
                <h3 className="font-display font-bold text-slate-800 text-lg mb-4 tracking-tight">Code Example</h3>
                <div className="rounded-2xl overflow-hidden bg-slate-900 shadow-sm border border-slate-800">
                  <pre className="!m-0 !p-6 !text-[13px] leading-relaxed">
                    <code className="language-python">{explanation.codeExample}</code>
                  </pre>
                </div>
              </div>
            )}

            {/* Tip Box (Dynamic) */}
            {explanation.tip && (
              <div className="bg-amber-50 border border-amber-100 p-5 rounded-2xl flex items-start space-x-4 text-slate-800 shadow-sm">
                <Lightbulb className="w-6 h-6 shrink-0 mt-0.5 text-amber-500" />
                <p className="text-[14px] font-medium leading-relaxed">
                  <span className="text-amber-600 font-bold block mb-1 uppercase tracking-widest text-[10px]">Optimal Strategy</span>
                  {explanation.tip}
                </p>
              </div>
            )}

          </div>

          {/* Action Buttons */}
          <div className="border-t border-slate-100 p-6 bg-slate-50 flex flex-col md:flex-row items-center justify-between gap-6 rounded-b-[20px]">
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <GlowButton className="px-8 flex items-center justify-center space-x-2 w-full sm:w-auto text-sm">
                <Sparkles className="w-4 h-4" />
                <span className="font-bold">Test Knowledge</span>
              </GlowButton>
              <GlowButton 
                variant="secondary"
                onClick={() => handleExplain(null, style === 'beginner' ? 'intermediate' : (style === 'intermediate' ? 'advanced' : 'beginner'))}
                className="px-8 w-full sm:w-auto flex items-center justify-center text-sm"
              >
                <span className="font-bold">Level Up Explanation</span>
              </GlowButton>
            </div>
            
            <div className="flex items-center space-x-3 w-full md:w-auto justify-center">
              <button className="p-3 border border-slate-200 rounded-xl bg-white text-slate-400 hover:text-emerald-500 hover:border-emerald-200 shadow-sm transition-colors">
                <ThumbsUp className="w-5 h-5" />
              </button>
              <button className="p-3 border border-slate-200 rounded-xl bg-white text-slate-400 hover:text-red-500 hover:border-red-200 shadow-sm transition-colors">
                <ThumbsDown className="w-5 h-5" />
              </button>
            </div>
          </div>

        </FloatingCard>
      )}

    </div>
  );
};

export default Learn;
