import React, { useState, useEffect } from 'react';
import { getWeatherIcon } from './WeatherIcons';
import ForecastCard from './ForecastCard';
import DetailCard from './DetailCard';
import styles from './WeatherDisplay.module.css';

function getCurrentTime() {
  return new Date().toLocaleString('en-US', {
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

function formatDay(dateStr, index) {
  if (index === 0) return 'Today';
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[new Date(dateStr).getDay()];
}

function WeatherDisplay({ data, onRefresh }) {
  const { weatherResponse, dayTemp } = data;
  const [time, setTime] = useState(getCurrentTime());

  useEffect(() => {
    const timer = setInterval(() => setTime(getCurrentTime()), 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <p className={styles.resultsLabel}>Results for</p>
          <h1 className={styles.cityName}>
            {weatherResponse.city},&nbsp;
            <span className={styles.region}>{weatherResponse.region}</span>
          </h1>
        </div>
        <div className={styles.headerRight}>
          <h2 className={styles.weatherTitle}>Weather</h2>
          <p className={styles.time}>{time}</p>
          <p className={styles.condition}>{weatherResponse.condition}</p>
        </div>
      </div>

      {/* Main temperature */}
      <div className={styles.mainWeather}>
        {getWeatherIcon(weatherResponse.condition, 'large')}
        <div className={styles.tempBlock}>
          <span className={styles.tempValue}>{Math.round(weatherResponse.temperatore)}</span>
          <span className={styles.tempUnit}>°C</span>
        </div>
      </div>

      {/* Detail cards */}
      <div className={styles.detailGrid}>
        <DetailCard icon="📍" label="Location"  value={`${weatherResponse.city}, ${weatherResponse.country}`} />
        <DetailCard icon="🌤"  label="Condition" value={weatherResponse.condition} />
        <DetailCard icon="🗺"  label="Region"    value={weatherResponse.region} />
      </div>

      {/* Forecast */}
      <div className={styles.forecastSection}>
        <p className={styles.sectionTitle}>{dayTemp.length}-Day Forecast</p>
        <div className={styles.forecastGrid}>
          {dayTemp.map((day, i) => (
            <ForecastCard
              key={day.date}
              day={formatDay(day.date, i)}
              condition={weatherResponse.condition}
              maxTemp={day.maxTemp}
              minTemp={day.minTemp}
            />
          ))}
        </div>
      </div>

      {/* Refresh */}
      <div className={styles.refreshRow}>
        <button className={styles.refreshBtn} onClick={onRefresh}>
          🔄 Refresh
        </button>
      </div>
    </div>
  );
}

export default WeatherDisplay;
