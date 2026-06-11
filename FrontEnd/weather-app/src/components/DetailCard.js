import React from 'react';
import styles from './DetailCard.module.css';

function DetailCard({ icon, label, value }) {
  return (
    <div className={styles.card}>
      <span className={styles.label}>{icon} {label}</span>
      <span className={styles.value}>{value}</span>
    </div>
  );
}

export default DetailCard;
