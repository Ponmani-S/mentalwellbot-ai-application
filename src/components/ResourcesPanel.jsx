/**
 * components/ResourcesPanel.jsx
 * Static mental health resource library — Component D (Database Integration).
 */

import React from 'react';
import { RESOURCES, CRISIS_LINES } from '../utils/resources';
import styles from './ResourcesPanel.module.css';

export default function ResourcesPanel() {
  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>Mental Health Resources</h2>

      <div className={styles.crisis}>
        <div className={styles.crisisIcon}>🆘</div>
        <div>
          <strong className={styles.crisisHeading}>Need immediate help?</strong>
          <div className={styles.crisisLines}>
            {CRISIS_LINES.map((c) => (
              <div key={c.name} className={styles.crisisLine}>
                <span className={styles.crisisName}>{c.name}</span>
                <span className={styles.crisisContact}>{c.contact}</span>
                <span className={styles.crisisRegion}>{c.region}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.grid}>
        {RESOURCES.map((r) => (
          <div key={r.id} className={styles.card}>
            <div className={styles.cardIcon} style={{ background: r.color }}>{r.icon}</div>
            <div className={styles.cardTitle}>{r.title}</div>
            <div className={styles.cardDesc}>{r.description}</div>
            <div className={styles.tips}>
              {r.tips.map((tip, i) => (
                <div key={i} className={styles.tip}>
                  <span className={styles.tipBullet} />
                  {tip}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
