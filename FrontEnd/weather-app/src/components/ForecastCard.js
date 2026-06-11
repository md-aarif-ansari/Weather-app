import React from 'react';
import { getWeatherIcon } from './WeatherIcons';
import styles from './ForecastCard.module.css';

function ForecastCard({ day, condition, maxTemp, minTemp }) {
  return (
    <div className={styles.card}>
      <span className={styles.day}>{day}</span>
      {getWeatherIcon(condition, 'small')}
      <div className={styles.temps}>
        <span className={styles.maxTemp}>{Math.round(maxTemp)}°</span>
        <span className={styles.minTemp}>{Math.round(minTemp)}°</span>
      </div>
    </div>
  );
}

export default ForecastCard;
