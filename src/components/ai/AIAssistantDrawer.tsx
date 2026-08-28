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
  Mic
} from 'lucide-react';
import { motion } from 'framer-motion';
import { ProductImage } from '../ui/ProductImage';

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
        message: 'Speak what you are looking for.'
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
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="w-screen max-w-md sm:max-w-lg bg-[#0B0F17] border-l border-slate-800 shadow-2xl flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-5 border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 p-0.5 shadow-glow-indigo">
                <div className="w-full h-full bg-[#0B0F17] rounded-[14px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <div>
                <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
                  <span>Your Shopping Assistant</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </h3>
                <p className="text-xs text-slate-400">Tell me what you're looking for.</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={clearChat}
                className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-slate-900 transition-colors"
                title="Clear Chat"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsAssistantOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Conversation Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-center gap-2 mb-1.5 px-1">
                  {msg.sender === 'assistant' ? (
                    <>
                      <Bot className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="text-[11px] font-bold text-indigo-300">AURA Agent</span>
                    </>
                  ) : (
                    <>
                      <span className="text-[11px] font-bold text-slate-400">You</span>
                      <User className="w-3.5 h-3.5 text-indigo-400" />
                    </>
                  )}
                </div>

                {/* Message Bubble */}
                <div
                  className={`max-w-[92%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-tr-none shadow-md'
                      : 'glass-panel bg-slate-900/90 border border-slate-800 text-slate-200 rounded-tl-none shadow-lg'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {/* Extracted Intent Pill */}
                  {msg.intentData && msg.intentData.interpretedIntentSummary && (
                    <div className="mt-3 p-3 rounded-xl bg-slate-950/80 border border-indigo-500/30 text-xs">
                      <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-wider block mb-1">
                        🎯 Parsed Style Parameters:
                      </span>
                      <p className="text-slate-300 text-xs font-mono">{msg.intentData.interpretedIntentSummary}</p>
                    </div>
                  )}

                  {/* Recommended Products Carousel Cards */}
                  {msg.recommendedProductIds && msg.recommendedProductIds.length > 0 && (
                    <div className="mt-4 space-y-2.5">
                      <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block">
                        Recommended Pieces:
                      </span>

                      <div className="space-y-2">
                        {msg.recommendedProductIds.map(prodId => {
                          const prod = products.find(
                            p => p.productId === prodId || p.id === prodId
                          );
                          if (!prod) return null;
                          const pId = prod.productId || prod.id!;

                          return (
                            <div
                              key={pId}
                              className="p-3 rounded-2xl bg-slate-950/90 border border-slate-800 hover:border-indigo-500/40 transition-all flex items-center gap-3"
                            >
                              <div
                                className="w-12 h-14 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer"
                                onClick={() => openQuickView(prod)}
                              >
                                <ProductImage
                                  src={prod.thumbnail || prod.images?.[0] || ''}
                                  alt={prod.name}
                                  category={typeof prod.category === 'string' ? prod.category : undefined}
                                  className="w-full h-full object-cover"
                                />
                              </div>

                              <div className="flex-1 min-w-0">
                                <span className="text-[10px] font-bold text-indigo-400 uppercase">
                                  {prod.brand} {prod.aiScore ? `• ${prod.aiScore}% Match` : ''}
                                </span>
                                <h5 className="text-xs font-bold text-white truncate font-display">
                                  {prod.name}
                                </h5>
                                <span className="text-xs font-extrabold text-cyan-300 font-mono">
                                  {formatPrice(prod.price)}
                                </span>
                              </div>

                              <div className="flex flex-col gap-1">
                                <button
                                  onClick={() => openQuickView(prod)}
                                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
                                  title="Quick View"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => addToCart(prod)}
                                  className="p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm"
                                  title="Add to Bag"
                                >
                                  <ShoppingBag className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Follow-up Suggestion Chips */}
                {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5 max-w-[92%]">
                    {msg.suggestedFollowUps.map((chip, idx) => (
                      <button
                        key={idx}
                        onClick={() => sendMessage(chip)}
                        className="text-[11px] px-3 py-1 rounded-full bg-slate-900 hover:bg-indigo-950/80 text-slate-300 hover:text-indigo-200 border border-slate-800 hover:border-indigo-500/40 transition-all text-left"
                      >
                        ⚡ {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Thinking / Reasoning Animation */}
            {isThinking && (
              <div className="flex flex-col items-start">
                <div className="flex items-center gap-2 mb-1.5 px-1">
                  <Bot className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
                  <span className="text-[11px] font-bold text-indigo-300">AURA Agent</span>
                </div>

                <div className="p-4 rounded-2xl glass-panel bg-slate-900/90 border border-indigo-500/40 text-xs text-slate-200 w-[90%] shadow-lg space-y-2">
                  <div className="flex items-center gap-2 text-indigo-300 font-semibold text-xs mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                    <span>Analyzing your style requirements...</span>
                  </div>

                  <div className="space-y-1.5">
                    {activeThinkingSteps.map((step, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 text-[11px] text-slate-300 font-mono"
                      >
                        <Check className="w-3 h-3 text-cyan-400 flex-shrink-0" />
                        <span>{step}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Box with Voice Icon */}
          <div className="p-4 border-t border-slate-800 bg-slate-950">
            <form onSubmit={handleSubmit} className="relative flex items-center">
              <input
                type="text"
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                placeholder="Ask me anything about outfits or styling..."
                className="w-full pl-4 pr-20 py-3.5 rounded-2xl glass-input text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none"
              />

              <div className="absolute right-2 flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleVoiceTrigger}
                  className={`p-2 rounded-xl text-slate-400 hover:text-white transition-colors ${
                    isListening ? 'text-rose-400 animate-pulse' : ''
                  }`}
                >
                  <Mic className="w-4 h-4" />
                </button>

                <button
                  type="submit"
                  disabled={!inputVal.trim() || isThinking}
                  className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 text-white transition-all shadow-glow-indigo"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
