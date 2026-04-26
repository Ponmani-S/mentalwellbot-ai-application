/**
 * App.jsx
 * Root component for MentalWellBot.
 * Composes the header, sidebar, and main panel area.
 *
 * Architecture overview:
 *  A. NLP           — Anthropic Claude API (utils/anthropic.js)
 *  B. ML Algorithms — claude-sonnet-4 model (trained on vast corpora)
 *  C. Sentiment     — parseSentimentScore in utils/sentiment.js + SentimentBar
 *  D. Database      — utils/resources.js + ResourcesPanel
 *  E. Continuous    — full conversation history passed per request (hooks/useChat.js)
 */

import React, { useState } from 'react';
import { useChat } from './hooks/useChat';
import Sidebar from './components/Sidebar';
import ChatPanel from './components/ChatPanel';
import ResourcesPanel from './components/ResourcesPanel';
import InsightsPanel from './components/InsightsPanel';
import styles from './App.module.css';

export default function App() {
  const [activePanel, setActivePanel] = useState('chat');
  const { messages, isLoading, sentimentScore, sentimentHistory, sendMessage, clearChat } = useChat();

  const handleSend = (text) => {
    setActivePanel('chat');
    sendMessage(text);
  };

  return (
    <div className={styles.app}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <svg viewBox="0 0 20 20" fill="none" width="20" height="20">
            <circle cx="10" cy="10" r="7" stroke="#9FE1CB" strokeWidth="1.5" />
            <path d="M7 9.5C7 8.5 7.8 7.5 9 7.5C10.2 7.5 10.5 8.5 10 9.5C9.5 10.5 9 11 9 12.5"
              stroke="#E1F5EE" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="9" cy="14" r="0.75" fill="#E1F5EE" />
          </svg>
        </div>
        <div>
          <div className={styles.appName}>MentalWellBot</div>
          <div className={styles.appTagline}>AI mental health companion</div>
        </div>
        <div className={styles.headerRight}>
          <div className={styles.statusDot} />
          <span className={styles.statusText}>Online</span>
          <button className={styles.clearBtn} onClick={clearChat} title="Clear chat">
            ↺ New chat
          </button>
        </div>
      </header>

      {/* Body */}
      <div className={styles.body}>
        <Sidebar
          activePanel={activePanel}
          onPanelChange={setActivePanel}
          onSendMessage={handleSend}
        />

        <main className={styles.main}>
          {activePanel === 'chat' && (
            <ChatPanel
              messages={messages}
              isLoading={isLoading}
              sentimentScore={sentimentScore}
              onSend={handleSend}
            />
          )}
          {activePanel === 'resources' && <ResourcesPanel />}
          {activePanel === 'insights' && (
            <InsightsPanel messages={messages} sentimentHistory={sentimentHistory} />
          )}
        </main>
      </div>
    </div>
  );
}
