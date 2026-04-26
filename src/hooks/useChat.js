/**
 * hooks/useChat.js
 * Core chat state and logic hook for MentalWellBot.
 * Implements components A (NLP via API), B (ML), C (Sentiment), E (Continuous Learning).
 */

import { useState, useCallback, useRef } from 'react';
import { sendToAPI } from '../utils/anthropic';
import {
  parseSentimentScore,
  parseResources,
  cleanBotText,
} from '../utils/sentiment';

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'bot',
  text: "Hello! I'm MentalWellBot, your AI mental health companion. I'm here to listen, support you, and help connect you with resources. Everything you share is handled with care. 💙\n\nHow are you feeling today?",
  resources: [],
  timestamp: new Date(),
};

const QUICK_REPLIES = [
  "I'm feeling anxious",
  'I have been feeling low lately',
  'Help me manage stress',
  'Breathing exercises please',
  'I cannot sleep well',
  'I need mindfulness tips',
];

export function useChat() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sentimentScore, setSentimentScore] = useState(50);
  const [sentimentHistory, setSentimentHistory] = useState([]);

  // API history (role: user | assistant) — separate from display messages
  const apiHistory = useRef([]);

  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || isLoading) return;

    setError(null);

    // Add user message to display
    const userMsg = {
      id: Date.now().toString(),
      role: 'user',
      text: text.trim(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);

    // Add to API history (component E: continuous learning via full context)
    apiHistory.current = [
      ...apiHistory.current,
      { role: 'user', content: text.trim() },
    ];

    setIsLoading(true);

    try {
      // Component A: NLP — send to Anthropic API with full history
      const rawResponse = await sendToAPI(apiHistory.current);

      // Component C: Sentiment Analysis
      const score = parseSentimentScore(rawResponse);
      setSentimentScore(score);
      setSentimentHistory((prev) => [...prev, score]);

      // Component D: Parse inline resource cards
      const resources = parseResources(rawResponse);
      const cleanText = cleanBotText(rawResponse);

      const botMsg = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        text: cleanText,
        resources,
        sentimentScore: score,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMsg]);

      // Persist bot reply to API history for continuous learning
      apiHistory.current = [
        ...apiHistory.current,
        { role: 'assistant', content: rawResponse },
      ];
    } catch (err) {
      setError(err.message);
      const errMsg = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        text:
          err.message.includes('API key')
            ? err.message
            : "I'm having trouble connecting right now. If you're in crisis, please call or text 988 immediately.",
        resources: [],
        timestamp: new Date(),
        isError: true,
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const clearChat = useCallback(() => {
    setMessages([INITIAL_MESSAGE]);
    apiHistory.current = [];
    setSentimentScore(50);
    setSentimentHistory([]);
    setError(null);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sentimentScore,
    sentimentHistory,
    sendMessage,
    clearChat,
    quickReplies: QUICK_REPLIES,
  };
}
