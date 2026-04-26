/**
 * components/ChatPanel.jsx
 * Main chat interface — orchestrates messages, input, quick replies,
 * and the typing indicator.
 */

import React, { useRef, useEffect, useState } from 'react';
import Message from './Message';
import TypingIndicator from './TypingIndicator';
import SentimentBar from './SentimentBar';
import styles from './ChatPanel.module.css';

const QUICK_REPLIES = [
  "I'm feeling anxious",
  'I have been feeling low lately',
  'Help me manage stress',
  'Breathing exercises',
  'I cannot sleep well',
  'Mindfulness tips',
];

export default function ChatPanel({ messages, isLoading, sentimentScore, onSend }) {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = () => {
    const text = inputText.trim();
    if (!text || isLoading) return;
    setInputText('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    onSend(text);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e) => {
    setInputText(e.target.value);
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 100) + 'px';
  };

  return (
    <div className={styles.panel}>
      <SentimentBar score={sentimentScore} />

      <div className={styles.messages}>
        {messages.map((msg) => (
          <Message key={msg.id} message={msg} />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick reply chips — shown only when no messages beyond welcome */}
      {messages.length <= 1 && (
        <div className={styles.chips}>
          {QUICK_REPLIES.map((r) => (
            <button key={r} className={styles.chip} onClick={() => onSend(r)}>
              {r}
            </button>
          ))}
        </div>
      )}

      <div className={styles.inputArea}>
        <div className={styles.inputWrap}>
          <textarea
            ref={textareaRef}
            className={styles.input}
            placeholder="Share what's on your mind…"
            rows={1}
            value={inputText}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
          />
        </div>
        <button
          className={styles.sendBtn}
          onClick={handleSend}
          disabled={isLoading || !inputText.trim()}
          aria-label="Send message"
        >
          <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
            <path d="M14 8L2 2l3 6-3 6 12-6z" fill="white" />
          </svg>
        </button>
      </div>

      <div className={styles.disclaimer}>
        Not a substitute for professional mental health care. In crisis? Call or text{' '}
        <strong>988</strong> (US) or your local emergency number.
      </div>
    </div>
  );
}
