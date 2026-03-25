import React, { useState, useContext, useRef, useEffect } from 'react';
import { Bot, X, Send, Loader2, MessageSquare, Sparkles } from 'lucide-react';
import { ChatContext } from '../../context/ChatContext';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const { messages, loading, sendMessage, clearChat } = useContext(ChatContext);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (e, customText) => {
    if (e) e.preventDefault();
    const textToSend = customText || input;
    if (!textToSend.trim() || loading) return;
    sendMessage(textToSend);
    if (!customText) setInput('');
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button 
          id="chat-widget-btn"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-indigo-200 hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 z-50 group overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          <MessageSquare className="w-6 h-6 group-hover:animate-pulse relative z-10" />
        </button>
      )}

      {/* Chat Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full md:w-[420px] bg-white shadow-2xl border-l border-slate-200 z-50 transform transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header */}
        <div className="h-24 bg-white border-b border-slate-100 flex items-center justify-between px-6 shrink-0 z-10 shadow-sm">
          <div className="flex items-center text-slate-800">
            <div className="w-12 h-12 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center justify-center mr-4 relative">
              <Bot className="w-6 h-6 text-indigo-600" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
            </div>
            <div>
              <h3 className="font-display font-bold text-xl tracking-tight">MemX AI Core</h3>
              <p className="text-emerald-600 text-[10px] font-bold uppercase tracking-widest mt-0.5">Assistant Active</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="w-10 h-10 bg-slate-50 border border-transparent hover:border-slate-200 hover:bg-slate-100 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 z-10 scrollbar-hide bg-slate-50/50">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-4 px-6 fade-in">
              <div className="w-20 h-20 bg-indigo-50 border border-indigo-100 rounded-full flex items-center justify-center shadow-sm">
                <Sparkles className="w-8 h-8 text-indigo-400" />
              </div>
              <p className="text-sm font-medium leading-relaxed max-w-[250px]">
                I'm ready to assist with your learning. Ask me anything!
              </p>
            </div>
          )}
          
          {messages.map((msg, idx) => {
            const isUser = msg.role === 'user';
            
            if (isUser) {
              return (
                <div key={idx} className="flex justify-end fade-in">
                  <div className="max-w-[85%] rounded-2xl px-5 py-4 text-[14px] font-medium shadow-sm bg-indigo-600 text-white rounded-br-[4px]">
                    <div className="whitespace-pre-wrap leading-relaxed">{msg.content}</div>
                  </div>
                </div>
              );
            }

            return (
              <div key={idx} className="flex justify-start space-x-4 fade-in">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 shrink-0 flex items-center justify-center shadow-sm relative overflow-hidden">
                   <div className="absolute inset-0 bg-blue-50/50" />
                   <Bot className="w-5 h-5 text-indigo-600 relative z-10" />
                </div>
                <div className="text-[14px] font-medium text-slate-700 leading-relaxed max-w-[85%] pt-1">
                  <div className="whitespace-pre-wrap">{msg.content}</div>
                </div>
              </div>
            );
          })}
          
          {loading && (
            <div className="flex justify-start space-x-4 fade-in">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 shrink-0 flex items-center justify-center shadow-sm">
                 <Bot className="w-5 h-5 text-slate-400" />
              </div>
              <div className="flex items-center space-x-3 text-indigo-600 pt-2 bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-2xl rounded-bl-[4px]">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Synthesizing...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="shrink-0 p-6 bg-white border-t border-slate-100 z-20 pb-8">
          
          <form onSubmit={e => handleSend(e)} className="relative flex items-center mb-5 group">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..." 
              className="w-full bg-white border-2 border-slate-200 rounded-2xl py-4 flex pl-5 pr-16 focus:ring-0 focus:border-indigo-500 text-[14px] outline-none font-medium text-slate-800 placeholder-slate-400 shadow-sm transition-all"
            />
            <button 
              type="submit" 
              disabled={!input.trim() || loading}
              className="absolute right-2 w-10 h-10 flex items-center justify-center bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 shadow-sm disabled:opacity-50 disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Prompt suggestions */}
          <div className="flex items-center space-x-3 overflow-x-auto scrollbar-hide pb-2">
            {['Explain recursion', 'SQL example', 'Next question'].map(prompt => (
              <button 
                key={prompt}
                onClick={() => handleSend(null, prompt)}
                className="whitespace-nowrap px-4 py-2 bg-slate-50 border border-slate-200 hover:border-indigo-300 text-slate-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-xl text-[10px] uppercase font-bold tracking-widest transition-all"
              >
                {prompt}
              </button>
            ))}
          </div>

        </div>
        
      </div>

      {/* Backdrop */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 transition-opacity"
        />
      )}
    </>
  );
};

export default ChatWidget;
