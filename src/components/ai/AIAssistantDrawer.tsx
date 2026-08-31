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
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="w-screen max-w-md sm:max-w-lg bg-[#0B0B0D] border-l border-[#D6B36A]/20 shadow-2xl flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-5 border-b border-[#D6B36A]/15 bg-[#050505]/95 backdrop-blur-xl flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#D6B36A] via-[#F4DFA6] to-[#EFE9DD] p-0.5 shadow-glow-gold">
                <div className="w-full h-full bg-[#050505] rounded-[14px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-[#F4DFA6]" />
                </div>
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#F7F4EE] font-display flex items-center gap-2">
                  <span>AURA Luxury Concierge</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </h3>
                <p className="text-xs text-[#9D8148] font-mono">Neural Shopping & Style Advisory</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={clearChat}
                className="p-2 rounded-xl text-[#9D8148] hover:text-rose-400 hover:bg-[#151518] transition-colors"
                title="Clear Chat"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsAssistantOpen(false)}
                className="p-2 rounded-xl text-[#C8C2B5] hover:text-white hover:bg-[#151518] transition-colors"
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
                      <Bot className="w-3.5 h-3.5 text-[#D6B36A]" />
                      <span className="text-[11px] font-bold text-[#F4DFA6] font-mono">AURA AGENT</span>
                    </>
                  ) : (
                    <>
                      <span className="text-[11px] font-bold text-[#9D8148] font-mono">YOU</span>
                      <User className="w-3.5 h-3.5 text-[#EFE9DD]" />
                    </>
                  )}
                </div>

                {/* Message Bubble */}
                <div
                  className={`max-w-[92%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#18181D] text-[#F7F4EE] rounded-tr-none border border-[#D6B36A]/30 shadow-md font-medium'
                      : 'bg-[#111113] border border-[#D6B36A]/18 text-[#EFE9DD] rounded-tl-none shadow-lg'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {/* Extracted Intent / Entities Summary */}
                  {msg.extractedEntities && (msg.extractedEntities.destination || msg.extractedEntities.weather || msg.extractedEntities.budget || msg.extractedEntities.useCase) && (
                    <div className="mt-3 p-3 rounded-xl bg-[#050505] border border-[#D6B36A]/25 text-xs space-y-1.5">
                      <span className="text-[10px] font-bold text-[#F4DFA6] uppercase tracking-wider block font-mono">
                        ✦ Extracted Discovery Intent:
                      </span>
                      <div className="grid grid-cols-2 gap-1.5 text-[11px] font-mono text-[#C8C2B5]">
                        {msg.extractedEntities.destination && (
                          <div><span className="text-[#9D8148]">DEST:</span> {msg.extractedEntities.destination}</div>
                        )}
                        {msg.extractedEntities.weather && (
                          <div><span className="text-[#9D8148]">CLIMATE:</span> {msg.extractedEntities.weather}</div>
                        )}
                        {msg.extractedEntities.budget && (
                          <div><span className="text-[#9D8148]">BUDGET:</span> ₹{msg.extractedEntities.budget.toLocaleString('en-IN')}</div>
                        )}
                        {msg.extractedEntities.useCase && (
                          <div><span className="text-[#9D8148]">USE CASE:</span> {msg.extractedEntities.useCase}</div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Clarification Selectable Options */}
                  {msg.clarificationOptions && msg.clarificationOptions.length > 0 && (
                    <div className="mt-3 p-3 rounded-xl bg-[#050505] border border-[#D6B36A]/25">
                      <span className="text-[10px] font-bold text-[#F4DFA6] uppercase tracking-wider block mb-2 font-mono">
                        ✦ Select option to refine discovery:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {msg.clarificationOptions.map((opt, oIdx) => (
                          <button
                            key={oIdx}
                            onClick={() => sendMessage(opt)}
                            className="px-3.5 py-1.5 rounded-lg bg-[#151518] hover:bg-[#D6B36A] text-[#EFE9DD] hover:text-[#050505] border border-[#D6B36A]/30 text-xs font-semibold tracking-wide shadow-sm hover:scale-[1.02] transition-all font-sans"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Recommended Products Carousel Cards */}
                  {msg.recommendedProductIds && msg.recommendedProductIds.length > 0 && (
                    <div className="mt-4 space-y-2.5">
                      <span className="text-[11px] font-bold text-[#F4DFA6] uppercase tracking-wider block font-mono">
                        Curated Recommendations:
                      </span>

                      <div className="space-y-2">
                        {msg.recommendedProductIds.slice(0, 3).map(prodId => {
                          const prod = (msg.products || products).find(
                            p => p.productId === prodId || p.id === prodId
                          );
                          if (!prod) return null;
                          const pId = prod.productId || prod.id!;

                          return (
                            <div
                              key={pId}
                              className="p-3 rounded-2xl bg-[#050505] border border-[#D6B36A]/20 hover:border-[#D6B36A]/60 transition-all flex items-center gap-3 shadow-sm"
                            >
                              <div
                                className="w-12 h-14 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer border border-[#D6B36A]/15"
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
                                <span className="text-[10px] font-bold text-[#D6B36A] uppercase font-mono">
                                  {prod.brand} {prod.aiScore ? `&bull; ${prod.aiScore}% Match` : ''}
                                </span>
                                <h5 className="text-xs font-bold text-[#F7F4EE] truncate font-display">
                                  {prod.name}
                                </h5>
                                <span className="text-xs font-extrabold text-[#F4DFA6] font-mono">
                                  {formatPrice(prod.price)}
                                </span>
                              </div>

                              <div className="flex flex-col gap-1">
                                <button
                                  onClick={() => openQuickView(prod)}
                                  className="p-1.5 rounded-lg bg-[#151518] hover:bg-[#202025] text-[#C8C2B5] hover:text-white border border-[#D6B36A]/15"
                                  title="Quick View"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => addToCart(prod)}
                                  className="p-1.5 rounded-lg bg-[#D6B36A] hover:bg-[#F4DFA6] text-[#050505] shadow-sm font-bold"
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
                        className="text-[11px] px-3.5 py-1 rounded-full bg-[#111113] hover:bg-[#151518] text-[#C8C2B5] hover:text-[#F7F4EE] border border-[#D6B36A]/20 hover:border-[#D6B36A]/50 transition-all text-left font-mono"
                      >
                        ⚡ {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Thinking / Reasoning Animation in Luxury Glass */}
            {isThinking && (
              <div className="flex flex-col items-start">
                <div className="flex items-center gap-2 mb-1.5 px-1">
                  <Bot className="w-3.5 h-3.5 text-[#D6B36A] animate-spin" />
                  <span className="text-[11px] font-bold text-[#F4DFA6] font-mono">AURA AGENT</span>
                </div>

                <div className="p-4 rounded-2xl bg-[#111113] border border-[#D6B36A]/30 text-xs text-[#EFE9DD] w-[90%] shadow-lg space-y-2">
                  <div className="flex items-center gap-2 text-[#F4DFA6] font-semibold text-xs mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#D6B36A] animate-pulse" />
                    <span>Analyzing luxury parameters & inventory...</span>
                  </div>

                  <div className="space-y-1.5">
                    {activeThinkingSteps.map((step, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 text-[11px] text-[#C8C2B5] font-mono"
                      >
                        <Check className="w-3 h-3 text-[#D6B36A] flex-shrink-0" />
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
          <div className="p-4 border-t border-[#D6B36A]/15 bg-[#050505]">
            <form onSubmit={handleSubmit} className="relative flex items-center">
              <input
                type="text"
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                placeholder="Ask AURA about outfits, materials, or style..."
                className="w-full pl-4 pr-20 py-3.5 rounded-2xl bg-[#111113] border border-[#D6B36A]/20 focus:border-[#D6B36A] text-xs sm:text-sm text-[#F7F4EE] placeholder-[#68542A] focus:outline-none"
              />

              <div className="absolute right-2 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleVoiceTrigger}
                  className={`p-2 rounded-xl text-[#9D8148] hover:text-white transition-colors ${
                    isListening ? 'text-rose-400 animate-pulse' : ''
                  }`}
                >
                  <Mic className="w-4 h-4" />
                </button>

                <button
                  type="submit"
                  disabled={!inputVal.trim() || isThinking}
                  className="p-2.5 rounded-xl bg-gradient-to-r from-[#F4DFA6] via-[#D6B36A] to-[#9D8148] text-[#050505] font-bold hover:brightness-110 disabled:opacity-30 transition-all shadow-glow-gold"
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
