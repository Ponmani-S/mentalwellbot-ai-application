/**
 * components/Message.jsx
 * Renders a single chat message bubble for either the user or the bot.
 * Bot messages can include inline resource cards (component D).
 */

import React from 'react';
import styles from './Message.module.css';

function ResourceCard({ title, desc }) {
  return (
    <div className={styles.resourceCard}>
      <div className={styles.resourceTitle}>{title}</div>
      <div className={styles.resourceDesc}>{desc}</div>
    </div>
  );
}

export default function Message({ message }) {
  const { role, text, resources, timestamp, isError } = message;
  const isBot = role === 'bot';

  const time = timestamp instanceof Date
    ? timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : '';

  return (
    <div className={`${styles.wrapper} ${isBot ? styles.bot : styles.user}`}>
      <div className={`${styles.avatar} ${isBot ? styles.botAvatar : styles.userAvatar}`}>
        {isBot ? 'MW' : 'You'}
      </div>
      <div className={styles.content}>
        <div className={`${styles.bubble} ${isBot ? styles.botBubble : styles.userBubble} ${isError ? styles.errorBubble : ''}`}>
          {/* Render text with newlines */}
          {text.split('\n').map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < text.split('\n').length - 1 && <br />}
            </React.Fragment>
          ))}
          {resources && resources.length > 0 && (
            <div className={styles.resources}>
              {resources.map((r, i) => (
                <ResourceCard key={i} title={r.title} desc={r.desc} />
              ))}
            </div>
          )}
        </div>
        <div className={`${styles.time} ${!isBot ? styles.timeRight : ''}`}>{time}</div>
      </div>
    </div>
  );
}
