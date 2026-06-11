import React from 'react';
import styles from './ErrorMessage.module.css';

function ErrorMessage({ message, onRetry }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.icon}>⚠️</div>
      <h3 className={styles.title}>Could not load weather</h3>
      <p className={styles.message}>{message}</p>
      <button className={styles.retryBtn} onClick={onRetry}>
        Try Again
      </button>
    </div>
  );
}

export default ErrorMessage;
