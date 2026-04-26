/**
 * components/Sidebar.jsx
 * Navigation sidebar with topic shortcuts, mood tracker, and panel navigation.
 */

import React, { useState } from 'react';
import styles from './Sidebar.module.css';

const MOOD_OPTIONS = [
  { emoji: '😔', label: 'Very sad',  value: 1 },
  { emoji: '😕', label: 'Sad',       value: 2 },
  { emoji: '😐', label: 'Neutral',   value: 3 },
  { emoji: '🙂', label: 'Good',      value: 4 },
  { emoji: '😊', label: 'Great',     value: 5 },
];

const TOPICS = [
  { icon: '🌀', label: 'Anxiety',     prompt: 'I want to talk about anxiety' },
  { icon: '🌧️', label: 'Depression',  prompt: 'I need help with depression' },
  { icon: '😮‍💨', label: 'Stress',      prompt: 'Help me with stress management' },
  { icon: '🌙', label: 'Sleep',       prompt: "I've been having trouble sleeping" },
  { icon: '🧘', label: 'Mindfulness', prompt: 'Give me mindfulness tips' },
  { icon: '🫂', label: 'Grief',       prompt: 'I am dealing with grief and loss' },
];

export default function Sidebar({ activePanel, onPanelChange, onSendMessage }) {
  const [selectedMood, setSelectedMood] = useState(null);

  return (
    <aside className={styles.sidebar}>
      <div className={styles.section}>
        <span className={styles.sectionLabel}>Navigation</span>
        {['chat', 'resources', 'insights'].map((p) => (
          <button
            key={p}
            className={`${styles.navBtn} ${activePanel === p ? styles.active : ''}`}
            onClick={() => onPanelChange(p)}
          >
            <span className={styles.navIcon}>
              {p === 'chat' ? '💬' : p === 'resources' ? '📚' : '📊'}
            </span>
            {p.charAt(0).toUpperCase() + p.slice(1)}
          </button>
        ))}
      </div>

      <div className={styles.section}>
        <span className={styles.sectionLabel}>Topics</span>
        {TOPICS.map((t) => (
          <button
            key={t.label}
            className={styles.navBtn}
            onClick={() => { onPanelChange('chat'); onSendMessage(t.prompt); }}
          >
            <span className={styles.navIcon}>{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      <div className={styles.moodTracker}>
        <div className={styles.moodLabel}>How are you feeling?</div>
        <div className={styles.moodRow}>
          {MOOD_OPTIONS.map((m) => (
            <button
              key={m.value}
              className={`${styles.moodBtn} ${selectedMood === m.value ? styles.moodSelected : ''}`}
              title={m.label}
              onClick={() => {
                setSelectedMood(m.value);
                onPanelChange('chat');
                onSendMessage(`I am feeling ${m.label.toLowerCase()} right now`);
              }}
            >
              {m.emoji}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
