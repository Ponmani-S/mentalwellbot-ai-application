/**
 * components/SentimentBar.jsx
 * Displays a real-time sentiment gauge — Component C (Sentiment Analysis).
 */

import React from 'react';
import { classifySentiment } from '../utils/sentiment';
import styles from './SentimentBar.module.css';

export default function SentimentBar({ score }) {
  const { label, color, bgColor, fillColor } = classifySentiment(score);

  return (
    <div className={styles.bar}>
      <span className={styles.label}>Sentiment</span>
      <div className={styles.track}>
        <div
          className={styles.fill}
          style={{ width: `${score}%`, background: fillColor }}
        />
      </div>
      <span className={styles.tag} style={{ color, background: bgColor }}>
        {label}
      </span>
    </div>
  );
}
