import React, { useState } from 'react';
import styles from './SearchForm.module.css';

function SearchForm({ onSearch, loading }) {
  const [city, setCity] = useState('Agra');
  const [days, setDays] = useState('7');

  function handleSubmit(e) {
    e.preventDefault();
    if (city.trim()) onSearch(city.trim(), parseInt(days));
  }

  return (
    <div className={styles.searchSection}>
      <form onSubmit={handleSubmit} className={styles.searchForm}>
        {/* City */}
        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="city-input">CITY</label>
          <input
            id="city-input"
            type="text"
            className={styles.input}
            value={city}
            onChange={e => setCity(e.target.value)}
            placeholder="Enter city name…"
            required
            autoFocus
          />
        </div>

        {/* Days */}
        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="days-input">FORECAST</label>
          <select
            id="days-input"
            className={styles.select}
            value={days}
            onChange={e => setDays(e.target.value)}
          >
            {[3, 5, 7, 10].map(d => (
              <option key={d} value={d}>{d} Days</option>
            ))}
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className={`${styles.searchBtn} ${loading ? styles.searchBtnDisabled : ''}`}
          disabled={loading}
        >
          {loading ? 'Loading…' : 'Search'}
        </button>
      </form>
    </div>
  );
}

export default SearchForm;
