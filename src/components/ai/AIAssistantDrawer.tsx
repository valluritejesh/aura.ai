import React, { useState, useRef, useEffect } from 'react';
import { useAI } from '../../context/AIContext';
import { useShop } from '../../context/ShopContext';
import {
  X,
  Sparkles,
  Send,
  Trash2,
  Check,
  ShoppingBag,
  Eye,
  Bot,
  User,
  Mic,
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { ProductImage } from '../ui/ProductImage';
import { AuraMascot } from '../mascot/AuraMascot';

export const AIAssistantDrawer: React.FC = () => {
  const {
    isAssistantOpen,
    setIsAssistantOpen,
    messages,
    isThinking,
    activeThinkingSteps,
    sendMessage,
    clearChat
  } = useAI();

  const { products, openQuickView, addToCart, formatPrice, addToast } = useShop();

  const [inputVal, setInputVal] = useState('');
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking, activeThinkingSteps]);

  if (!isAssistantOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim() && !isThinking) {
      sendMessage(inputVal.trim());
      setInputVal('');
    }
  };

  const handleVoiceTrigger = () => {
    if (!isListening) {
      setIsListening(true);
      addToast({
        type: 'ai',
        title: 'Listening...',
        message: 'Tell AURA what you need.'
      });
      setTimeout(() => {
        setInputVal('Waterproof blue jacket under ₹8,000 for coastal wedding size M');
        setIsListening(false);
      }, 2000);
    } else {
      setIsListening(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setIsAssistantOpen(false)}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="w-screen max-w-md sm:max-w-lg bg-white border-l border-slate-200 shadow-2xl flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-slate-100 bg-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AuraMascot mood={isThinking ? 'thinking' : 'idle'} size="md" />
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                  <span>AURA AI Concierge</span>
                  <span className="text-[10px] font-semibold text-purple-600 bg-purple-50 px-1.5 py-0.2 rounded-full border border-purple-200">
                    Live Agent
                  </span>
                </h3>
                <p className="text-xs text-slate-400">Contextual Shopping Discovery</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={clearChat}
                className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                title="Clear conversation"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsAssistantOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-slate-50/50">
            {messages.map((msg, index) => {
              const isUser = msg.sender === 'user';

              return (
                <div
                  key={msg.id || index}
                  className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="w-8 h-8 rounded-full bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600 flex-shrink-0 mt-1">
                      <Sparkles className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed ${
                      isUser
                        ? 'bg-purple-600 text-white rounded-tr-xs shadow-xs'
                        : 'bg-white text-slate-800 border border-slate-200/80 rounded-tl-xs shadow-2xs'
                    }`}
                  >
                    {/* Render message body with markdown emphasis formatting */}
                    <div className="whitespace-pre-line font-sans space-y-2">
                      {msg.text}
                    </div>

                    {/* Suggested follow ups */}
                    {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap gap-1.5">
                        {msg.suggestedFollowUps.map((prompt, pIdx) => (
                          <button
                            key={pIdx}
                            onClick={() => sendMessage(prompt)}
                            className="text-[11px] text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200/80 px-2.5 py-1 rounded-lg transition-colors text-left"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {isUser && (
                    <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-1">
                      TK
                    </div>
                  )}
                </div>
              );
            })}

            {/* Live Thinking Telemetry */}
            {isThinking && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 rounded-full bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600 flex-shrink-0 mt-1">
                  <Sparkles className="w-4 h-4 animate-spin text-purple-600" />
                </div>
                <div className="bg-white p-3.5 rounded-2xl border border-purple-100 shadow-2xs space-y-1.5 text-xs text-slate-600">
                  <div className="font-semibold text-purple-700 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-purple-600 animate-pulse" />
                    <span>AURA Reasoning Pipeline...</span>
                  </div>
                  {activeThinkingSteps.map((step, sIdx) => (
                    <div key={sIdx} className="text-[11px] text-slate-500 font-mono pl-3">
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Chat Input */}
          <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 bg-white">
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl p-1.5 focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-100 transition-all">
              <button
                type="button"
                onClick={handleVoiceTrigger}
                className={`p-2 rounded-xl transition-all ${
                  isListening
                    ? 'bg-rose-50 text-rose-600 animate-pulse'
                    : 'text-slate-400 hover:text-purple-600 hover:bg-purple-50'
                }`}
                title="Voice input"
              >
                <Mic className="w-4 h-4" />
              </button>

              <input
                type="text"
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                placeholder="Ask AURA anything..."
                className="flex-1 bg-transparent border-none outline-none text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 font-sans"
              />

              <button
                type="submit"
                disabled={isThinking || !inputVal.trim()}
                className={`p-2 rounded-xl transition-all ${
                  inputVal.trim() && !isThinking
                    ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-xs'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};
