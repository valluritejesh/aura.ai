import React, { createContext, useContext, useState } from 'react';
import { ChatMessage } from '../types';
import { generateAIAssistantResponse } from '../services/mockAiService';
import { shoppingIntentService } from '../services/ai/ShoppingIntentService';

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
    text: `Hello! I'm **AURA**, your AI Personal Shopping Assistant. 

Tell me what you're looking for using natural language — like your occasion, style preference, weather constraints, or budget!`,
    timestamp: 'Just now',
    suggestedFollowUps: [
      'I need something waterproof but stylish for a coastal wedding under ₹8,000, preferably blue, size M.',
      'Breathable pure linen shirts for summer Goa vacation under ₹4,000',
      'Minimalist merino wool blazer for office executive meetings',
      'High-performance marathon running shoes size UK 9'
    ]
  }
];

const AIContext = createContext<AIContextType | undefined>(undefined);

export const AIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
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

    // Step-by-step agent reasoning pipeline
    const simulatedSteps = [
      '🔍 Deconstructing query intent & natural language entities...',
      '🌦️ Parsing weather resistance, occasion & style constraints...',
      '💰 Evaluating budget bounds & discount thresholds...',
      '📦 Querying live catalog inventory & checking stock in preferred size...',
      '✨ Applying multi-factor ranking & calculating AI match confidence score...'
    ];

    for (let i = 0; i < simulatedSteps.length; i++) {
      await new Promise(res => setTimeout(res, 200));
      setActiveThinkingSteps(prev => [...prev, simulatedSteps[i]]);
    }

    try {
      const [aiResponse, intentResult] = await Promise.all([
        generateAIAssistantResponse(query),
        shoppingIntentService.understandIntent(query)
      ]);

      const assistantMsgId = `msg-ai-${Date.now()}`;
      const assistantMessage: ChatMessage = {
        id: assistantMsgId,
        sender: 'assistant',
        text: aiResponse.text,
        timestamp: 'Just now',
        intentData: aiResponse.intent,
        shoppingIntent: intentResult.intent,
        reasoningSteps: aiResponse.intent.reasoningSteps,
        recommendedProductIds: aiResponse.recommendedProductIds,
        suggestedFollowUps: aiResponse.suggestedFollowUps
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (e) {
      console.error('Error generating assistant response:', e);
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
