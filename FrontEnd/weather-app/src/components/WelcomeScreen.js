import React from 'react';
import styles from './WelcomeScreen.module.css';

function WelcomeScreen() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.emoji}>🌤️</div>
      <h2 className={styles.title}>Weather Dashboard</h2>
      <p className={styles.subtitle}>
        Enter a city name and select forecast days to get started.
      </p>
    </div>
  );
}

export default WelcomeScreen;
