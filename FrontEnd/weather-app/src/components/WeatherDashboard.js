import React, { useState, useCallback } from 'react';
import SearchForm      from './SearchForm';
import WeatherDisplay  from './WeatherDisplay';
import LoadingSpinner  from './LoadingSpinner';
import ErrorMessage    from './ErrorMessage';
import WelcomeScreen   from './WelcomeScreen';
import styles          from './WeatherDashboard.module.css';

const API_BASE = 'http://localhost:8080';

function WeatherDashboard() {
  const [status, setStatus]           = useState('idle');   // idle | loading | success | error
  const [weatherData, setWeatherData] = useState(null);
  const [errorMsg, setErrorMsg]       = useState('');
  const [lastSearch, setLastSearch]   = useState(null);

  const fetchWeather = useCallback(async (city, days) => {
    if (!city || days < 1 || days > 14) {
      setErrorMsg('City is required and days must be between 1 and 14.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    setLastSearch({ city, days });

    try {
      const params = new URLSearchParams({ city, days });
      const res = await fetch(`${API_BASE}/weather/forecast?${params}`);

      if (!res.ok) {
        throw new Error(`Server error ${res.status}: ${res.statusText}`);
      }

      const data = await res.json();

      if (!data.weatherResponse || !data.dayTemp) {
        throw new Error('Unexpected response format from API.');
      }

      setWeatherData(data);
      setStatus('success');
    } catch (err) {
      let msg = err.message;
      if (
        msg.includes('fetch') ||
        msg.includes('NetworkError') ||
        msg.includes('Failed to fetch')
      ) {
        msg =
          'Cannot reach the weather service. Make sure the server is running on localhost:8080.';
      }
      setErrorMsg(msg);
      setStatus('error');
    }
  }, []);

  function handleRetry() {
    if (lastSearch) fetchWeather(lastSearch.city, lastSearch.days);
    else setStatus('idle');
  }

  function handleRefresh() {
    if (lastSearch) fetchWeather(lastSearch.city, lastSearch.days);
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* App branding */}
        <div className={styles.brand}>
          <span className={styles.brandIcon}>⛅</span>
          <span className={styles.brandName}>WEATHER DASHBOARD</span>
        </div>

        {/* Search form */}
        <SearchForm onSearch={fetchWeather} loading={status === 'loading'} />

        {/* Content area */}
        <div className={styles.content}>
          {status === 'idle'    && <WelcomeScreen />}
          {status === 'loading' && <LoadingSpinner />}
          {status === 'error'   && (
            <ErrorMessage message={errorMsg} onRetry={handleRetry} />
          )}
          {status === 'success' && weatherData && (
            <WeatherDisplay data={weatherData} onRefresh={handleRefresh} />
          )}
        </div>
      </div>
    </div>
  );
}

export default WeatherDashboard;
