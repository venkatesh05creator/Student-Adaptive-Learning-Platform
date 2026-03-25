import React, { useState, useContext, useEffect } from 'react';
import { QuizContext } from '../context/QuizContext';
import { Loader2, Clock, CheckCircle2, ChevronRight, Check, BrainCircuit } from 'lucide-react';
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';
import FloatingCard from '../components/layout/FloatingCard';
import GlowButton from '../components/layout/GlowButton';
import GlowProgressBar from '../components/layout/GlowProgressBar';
import GlowBadge from '../components/layout/GlowBadge';
import { useLocation } from 'react-router-dom';

const Quiz = () => {
  const { quizData, quizResult, setQuizResult, loading, generateQuiz, submitQuiz } = useContext(QuizContext);
  const location = useLocation();
  
  const [answers, setAnswers] = useState([]); 
  const [currentP, setCurrentP] = useState(0);
  const [subjectiveInput, setSubjectiveInput] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const topic = params.get('topic');
    const diff = params.get('difficulty') || 'beginner';
    if (topic && (!quizData || quizData.topic !== topic)) {
      generateQuiz(topic, diff);
    }
  }, [location.search]);

  useEffect(() => {
    if (quizData) {
      Prism.highlightAll();
    }
  }, [quizData, currentP]);

  useEffect(() => {
    // Reset subjective input when moving to a new question
    if (quizData && quizData.questions) {
      const q = quizData.questions[currentP];
      if (q && q.type === 'SUBJECTIVE') {
        const existing = answers.find(a => a.questionId === q._id);
        setSubjectiveInput(existing ? existing.value : "");
      }
    }
  }, [currentP, quizData, answers]);

  const handleStart = (topic, difficulty) => {
    setAnswers([]);
    setCurrentP(0);
    generateQuiz(topic, difficulty);
  };

  const handleAnswerSelect = (qId, value) => {
    const newAnswers = [...answers.filter(a => a.questionId !== qId), { questionId: qId, value }];
    setAnswers(newAnswers);
  };

  const nextQuestion = () => setCurrentP(prev => prev + 1);

  const handleSubmit = () => {
    // Ensure the final subjective answer is saved if they didn't manually trigger a save
    const q = quizData.questions[currentP];
    let finalAnswers = [...answers];
    if (q.type === 'SUBJECTIVE' && subjectiveInput.trim()) {
      finalAnswers = [...finalAnswers.filter(a => a.questionId !== q._id), { questionId: q._id, value: subjectiveInput }];
    }
    submitQuiz(quizData.quizId, finalAnswers, 120); 
  };

  const currentTopic = new URLSearchParams(location.search).get('topic') || 'Dynamic Programming';
  const currentDiff = new URLSearchParams(location.search).get('difficulty') || 'beginner';

  if (loading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center space-y-6 fade-in">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
        <p className="text-slate-500 font-bold tracking-wider uppercase text-xs">Generating Quiz...</p>
      </div>
    );
  }

  if (quizResult) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 fade-in pb-12">
        <FloatingCard delay={0} className="p-8 text-center relative overflow-hidden bg-white">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-emerald-500" />
          
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-100">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </div>
          
          <h2 className="text-3xl font-display font-bold text-slate-800 mb-2 tracking-tight">Quiz Complete</h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest mb-10">Score: <span className="text-emerald-500">{quizResult.score}</span> / {quizResult.total}</p>
          
          <div className="flex justify-center space-x-6 mb-10">
            <div className="px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl flex items-center space-x-3">
              <Clock className="w-5 h-5 text-indigo-500" />
              <span className="text-sm font-bold text-slate-700">Elapsed</span>
            </div>
            <div className="px-5 py-3 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center space-x-3">
              <BrainCircuit className="w-5 h-5 text-indigo-500" />
              <span className="text-sm font-bold text-slate-700">{quizResult.nextSuggestedDifficulty.toUpperCase()}</span>
            </div>
          </div>

          <GlowButton onClick={() => window.location.href='/plan'} className="px-10 py-4 text-sm tracking-wider uppercase">
            Return to Study Plan →
          </GlowButton>
        </FloatingCard>

        {quizResult.breakdown && quizResult.breakdown.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest px-2">Detailed Feedback</h3>
            {quizResult.breakdown.map((q, i) => (
              <div key={i} className={`p-6 rounded-2xl border ${q.isCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'} relative fade-in`}>
                <h4 className="font-display font-bold text-slate-800 mb-2">{i + 1}. {q.questionText}</h4>
                <p className={`text-sm ${q.isCorrect ? 'text-emerald-700' : 'text-red-700'} mb-3`}>
                  Your Answer: <span className="font-bold">{q.type === 'SUBJECTIVE' ? q.userAnswer : q.options[q.userAnswer] || 'None'}</span>
                </p>
                <div className="bg-white/60 p-4 rounded-xl text-sm text-slate-700 leading-relaxed border border-white">
                  <strong>Explanation:</strong> {q.explanation}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (quizData && quizData.questions) {
    const q = quizData.questions[currentP];
    const isMCQ = q.type !== 'SUBJECTIVE';
    
    const userAnsObj = answers.find(a => a.questionId === q._id);
    const isAnswered = isMCQ ? userAnsObj !== undefined : false; // Subjective doesn't lock till next
    
    // For local evaluation of MCQs only
    const userAns = userAnsObj?.value;
    const isCorrectLocally = isMCQ ? userAns === q.correctIndex : null;
    
    const progressPercent = ((currentP + 1) / quizData.questions.length) * 100;
    
    const canProceed = isMCQ ? isAnswered : subjectiveInput.trim().length > 5;

    const handleSubjectiveSaveThenNext = () => {
      handleAnswerSelect(q._id, subjectiveInput);
      nextQuestion();
    };

    return (
      <div className="max-w-3xl mx-auto pb-12 fade-in">
        <FloatingCard delay={0} className="pb-6 relative z-10 bg-white shadow-sm border-slate-200">
          
          <div className="px-8 py-5 flex items-center justify-between border-b border-slate-100 bg-indigo-50/50 rounded-t-3xl">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-1">{quizData.difficulty} • {q.type === 'SUBJECTIVE' ? 'Written Response' : 'Multiple Choice'}</span>
            </div>
            <GlowBadge type="info" icon={<Clock className="w-3.5 h-3.5" />}>
              Active
            </GlowBadge>
          </div>

          <div className="px-8 pt-6 pb-4">
            <GlowProgressBar progress={progressPercent} className="mb-4 bg-slate-100" />
            <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">
              <span>Question {currentP + 1} of {quizData.questions.length}</span>
              <span className="text-indigo-600">{Math.round(progressPercent)}%</span>
            </div>
          </div>

          <div className="px-8 text-slate-800">
            <h3 className="text-xl font-display font-bold mb-8 leading-relaxed">{q.questionText}</h3>
            
            {q.questionText.includes('code') && (
              <div className="mb-8 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-sm">
                <pre className="!m-0 !p-5 !text-sm"><code className="language-python">{"def func():\\n  pass"}</code></pre>
              </div>
            )}

            {isMCQ ? (
              <div className="space-y-4 mb-8">
                {q.options && q.options.map((opt, idx) => {
                  let btnStyle = 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50';
                  let txtStyle = 'text-slate-600';
                  let letterBg = 'bg-slate-100 text-slate-500';

                  if (isAnswered) {
                    if (idx === q.correctIndex) {
                      btnStyle = 'border-emerald-300 bg-emerald-50';
                      txtStyle = 'text-emerald-800 font-bold';
                      letterBg = 'bg-emerald-200 text-emerald-800';
                    } else if (userAns === idx) {
                      btnStyle = 'border-red-300 bg-red-50';
                      txtStyle = 'text-red-800 font-bold';
                      letterBg = 'bg-red-200 text-red-800';
                    } else {
                      btnStyle = 'border-slate-200 bg-slate-50 opacity-60 grayscale-[30%]';
                      txtStyle = 'text-slate-600';
                      letterBg = 'bg-slate-200 text-slate-500';
                    }
                  } else if (userAns === idx) {
                    btnStyle = 'border-indigo-500 bg-indigo-50';
                  }

                  return (
                    <button 
                      key={idx}
                      onClick={() => !isAnswered && handleAnswerSelect(q._id, idx)}
                      disabled={isAnswered}
                      className={`w-full flex items-center justify-between text-left px-5 py-4 rounded-xl border-2 transition-all duration-200 ${btnStyle}`}
                    >
                      <div className="flex items-center space-x-4">
                        <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-colors ${letterBg}`}>
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className={`text-[0.95rem] leading-relaxed ${txtStyle}`}>{opt}</span>
                      </div>
                      {isAnswered && idx === q.correctIndex && (
                        <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center shadow-sm">
                          <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              // SUBJECTIVE INPUT
              <div className="mb-8">
                <textarea 
                  rows={5}
                  value={subjectiveInput}
                  onChange={(e) => setSubjectiveInput(e.target.value)}
                  placeholder="Type your explanation here..."
                  className="w-full bg-slate-50 border-2 border-slate-200 text-slate-700 text-sm p-4 rounded-xl focus:outline-none focus:border-indigo-400 focus:bg-white transition-all resize-none shadow-sm"
                />
              </div>
            )}

            {isMCQ && isAnswered && (
              <div className={`p-5 rounded-2xl border mb-8 relative fade-in ${isCorrectLocally ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-red-50 border-red-200 text-red-700'}`}>
                <div className="flex items-center mb-2">
                  <h4 className="font-display font-bold text-lg tracking-tight">
                    {isCorrectLocally ? 'Correct!' : 'Incorrect'}
                  </h4>
                </div>
                <p className={`text-sm font-medium leading-relaxed ${isCorrectLocally ? 'text-emerald-600' : 'text-red-600'}`}>
                  {q.explanation || 'Reviewed.'}
                </p>
              </div>
            )}

            <div className="flex justify-end pt-5 border-t border-slate-100">
              {currentP < quizData.questions.length - 1 ? (
                <GlowButton disabled={!canProceed} onClick={!isMCQ ? handleSubjectiveSaveThenNext : nextQuestion} variant="secondary" className="px-8 flex items-center group">
                  Proceed <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </GlowButton>
              ) : (
                <GlowButton disabled={!canProceed} onClick={handleSubmit} variant="primary" className="px-8">
                  Submit Output
                </GlowButton>
              )}
            </div>

          </div>
        </FloatingCard>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto pt-8">
      <FloatingCard delay={0} className="p-10 text-center relative overflow-hidden bg-white">
        
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mx-auto mb-6">
          <BrainCircuit className="w-8 h-8 text-indigo-500" />
        </div>
        
        <h2 className="text-3xl font-display font-bold text-slate-800 mb-6 tracking-tight">Practice Quiz</h2>
        
        <div className="flex justify-center mb-8">
          <GlowBadge type="primary" className="px-4 py-2 uppercase tracking-widest text-[10px]">
            Target: {currentTopic}
          </GlowBadge>
        </div>
        
        <p className="text-slate-500 text-sm mb-10 max-w-sm mx-auto font-medium leading-relaxed">
          Initialize assessment. Adaptive difficulty is active based on your recent performance.
        </p>
        
        <GlowButton onClick={() => handleStart(currentTopic, currentDiff)} className="px-10 py-4 mx-auto text-sm font-bold shadow-sm group">
          Start Quiz <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </GlowButton>
      </FloatingCard>
    </div>
  );
};

export default Quiz;
