/**
 * components/InsightsPanel.jsx
 * Session analytics dashboard — Component E (Continuous Learning feedback loop).
 * Displays sentiment trend, message count, and session mood summary.
 */

import React from 'react';
import { averageSentiment, classifySentiment } from '../utils/sentiment';
import styles from './InsightsPanel.module.css';

export default function InsightsPanel({ messages, sentimentHistory }) {
  const userMsgs = messages.filter((m) => m.role === 'user').length;
  const avgScore = averageSentiment(sentimentHistory);
  const { label: avgLabel } = classifySentiment(avgScore);

  const recentScores = sentimentHistory.slice(-8);

  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>Session Insights</h2>
      <p className={styles.subtitle}>
        MentalWellBot continuously learns from your conversation to refine its responses and better understand your emotional patterns.
      </p>

      <div className={styles.metricGrid}>
        <div className={styles.metric}>
          <div className={styles.metricNum}>{userMsgs}</div>
          <div className={styles.metricLabel}>Messages sent</div>
        </div>
        <div className={styles.metric}>
          <div className={styles.metricNum}>{sentimentHistory.length}</div>
          <div className={styles.metricLabel}>AI responses</div>
        </div>
        <div className={styles.metric} style={{ gridColumn: 'span 2' }}>
          <div className={styles.metricNum}>{avgLabel}</div>
          <div className={styles.metricLabel}>Average session sentiment</div>
        </div>
      </div>

      {recentScores.length > 0 && (
        <div className={styles.chartWrap}>
          <div className={styles.chartLabel}>Sentiment trend (last {recentScores.length} responses)</div>
          <div className={styles.chart}>
            {recentScores.map((score, i) => {
              const { fillColor } = classifySentiment(score);
              return (
                <div key={i} className={styles.chartBarWrap} title={`Response ${i + 1}: ${score}`}>
                  <div
                    className={styles.chartBar}
                    style={{ height: `${score}%`, background: fillColor }}
                  />
                </div>
              );
            })}
          </div>
          <div className={styles.chartAxis}>
            <span>Distressed</span>
            <span>Neutral</span>
            <span>Positive</span>
          </div>
        </div>
      )}

      <div className={styles.infoBox}>
        <div className={styles.infoTitle}>How MentalWellBot learns</div>
        <div className={styles.infoText}>
          Every message you send is included in the full conversation context passed to the AI model.
          This lets MentalWellBot adapt its tone, suggestions, and resources as the session evolves —
          a form of in-session continuous learning (Component E). Sentiment scores are analysed after
          each response to track your emotional state over time (Component C).
        </div>
      </div>
    </div>
  );
}
