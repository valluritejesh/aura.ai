import React, { createContext, useContext, useState } from 'react';
import { ChatMessage, IntentExtraction } from '../types';
import { useShop } from './ShopContext';

interface AIContextType {
  isAssistantOpen: boolean;
  setIsAssistantOpen: (open: boolean) => void;
  messages: ChatMessage[];
  isThinking: boolean;
  activeThinkingSteps: string[];
  sendMessage: (query: string) => Promise<void>;
  triggerStarterPrompt: (prompt: string) => void;
  clearChat: () => void;
}

const initialMessages: ChatMessage[] = [
  {
    id: 'msg-welcome',
    sender: 'assistant',
    text: `Hello! I'm **AURA**, your AI Personal Shopping Discovery Agent. 

Tell me what you're looking for using natural language — like your destination, occasion, style preference, weather constraints, or budget!`,
    timestamp: 'Just now',
    suggestedFollowUps: [
      'I am going to Kashmir. I need a stylish waterproof jacket under ₹10,000.',
      'Breathable pure linen shirts for summer Goa vacation under ₹4,000',
      'Minimalist merino wool blazer for office executive meetings',
      'High-performance marathon running shoes under ₹5,000'
    ]
  }
];

const AIContext = createContext<AIContextType | undefined>(undefined);

export const AIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { executeAgentQuery } = useShop();
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [isThinking, setIsThinking] = useState(false);
  const [activeThinkingSteps, setActiveThinkingSteps] = useState<string[]>([]);

  const sendMessage = async (query: string) => {
    if (!query.trim()) return;

    const userMsgId = `msg-user-${Date.now()}`;
    const userMessage: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      text: query,
      timestamp: 'Just now'
    };

    setMessages(prev => [...prev, userMessage]);
    setIsThinking(true);
    setActiveThinkingSteps([]);

    // Live agent reasoning pipeline telemetry
    const simulatedSteps = [
      '🔍 Deconstructing query intent & natural language entities...',
      '🌦️ Parsing weather resistance, occasion & style constraints...',
      '💰 Evaluating budget bounds & discount thresholds...',
      '📦 Querying live catalog inventory & checking stock in preferred size...',
      '✨ Applying multi-factor ranking & calculating AI match confidence score...'
    ];

    for (let i = 0; i < simulatedSteps.length; i++) {
      await new Promise(res => setTimeout(res, 80));
      setActiveThinkingSteps(prev => [...prev, simulatedSteps[i]]);
    }

    try {
      // Execute Single Source of Truth LangGraph Shopping Agent
      const agentResult = await executeAgentQuery(query);

      let intentData: IntentExtraction | undefined;
      if (agentResult.intent) {
        const i = agentResult.intent;
        intentData = {
          rawQuery: query,
          occasion: i.occasion?.[0],
          waterproof: i.requirements?.includes('waterproof') || i.features?.includes('waterproof'),
          style: i.style?.[0],
          budget: i.maxPrice || undefined,
          color: i.color?.[0],
          size: i.size?.[0],
          category: i.category || undefined,
          gender: i.gender || undefined,
          confidenceScore: i.confidence || 0.9,
          reasoningSteps: agentResult.executionTrace.map(t => `${t.node}: completed in ${t.durationMs}ms`),
          interpretedIntentSummary: i.explanation || `${i.category || 'Items'} ${i.maxPrice ? `under ₹${i.maxPrice.toLocaleString('en-IN')}` : ''}`.trim()
        };
      }

      const assistantMsgId = `msg-ai-${Date.now()}`;
      const assistantMessage: ChatMessage = {
        id: assistantMsgId,
        sender: 'assistant',
        text: agentResult.conversationalResponse || (
          agentResult.clarificationNeeded
            ? agentResult.clarificationQuestion || 'Please tell me more about what you need.'
            : `I found ${agentResult.totalMatches} matches for you.`
        ),
        timestamp: 'Just now',
        intentData,
        shoppingIntent: agentResult.intent || undefined,
        products: agentResult.products,
        recommendedProductIds: agentResult.products.map(p => p.productId || p.id!),
        suggestedFollowUps: agentResult.suggestedFollowUps,
        clarificationOptions: agentResult.clarificationOptions,
        uiAction: agentResult.action,
        extractedEntities: agentResult.extractedEntities,
        agentResult
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (e) {
      console.error('[AIContext] Error executing shopping agent:', e);
      const errorMsgId = `msg-err-${Date.now()}`;
      setMessages(prev => [
        ...prev,
        {
          id: errorMsgId,
          sender: 'assistant',
          text: 'I ran into an issue while orchestrating your request. Please try refining your query.',
          timestamp: 'Just now'
        }
      ]);
    } finally {
      setIsThinking(false);
      setActiveThinkingSteps([]);
    }
  };

  const triggerStarterPrompt = (prompt: string) => {
    setIsAssistantOpen(true);
    sendMessage(prompt);
  };

  const clearChat = () => {
    setMessages(initialMessages);
    setActiveThinkingSteps([]);
    setIsThinking(false);
  };

  return (
    <AIContext.Provider
      value={{
        isAssistantOpen,
        setIsAssistantOpen,
        messages,
        isThinking,
        activeThinkingSteps,
        sendMessage,
        triggerStarterPrompt,
        clearChat
      }}
    >
      {children}
    </AIContext.Provider>
  );
};

export const useAI = () => {
  const context = useContext(AIContext);
  if (!context) {
    throw new Error('useAI must be used within an AIProvider');
  }
  return context;
};
