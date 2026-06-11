# 🌤️ Weather Dashboard — React App

## Setup & Run

### Requirements
- Node.js v16+
- npm

### Steps

```bash
# 1. Zip extract karo
unzip weather-app.zip
cd weather-app

# 2. Dependencies install karo
npm install

# 3. App start karo
npm start
```

Browser automatically `http://localhost:3000` pe open ho jayega.

---

## Project Structure

```
weather-app/
├── public/
│   └── index.html
├── src/
│   ├── index.js                  ← Entry point
│   ├── index.css                 ← Global styles
│   ├── App.js                    ← Root component
│   └── components/
│       ├── WeatherDashboard.js   ← Main container (state management)
│       ├── WeatherDashboard.module.css
│       ├── SearchForm.js         ← City + days input form
│       ├── SearchForm.module.css
│       ├── WeatherDisplay.js     ← Full weather result view
│       ├── WeatherDisplay.module.css
│       ├── ForecastCard.js       ← Single forecast day card
│       ├── ForecastCard.module.css
│       ├── DetailCard.js         ← Location/condition/region card
│       ├── DetailCard.module.css
│       ├── LoadingSpinner.js     ← Loading state
│       ├── LoadingSpinner.module.css
│       ├── ErrorMessage.js       ← Error state with retry
│       ├── ErrorMessage.module.css
│       ├── WelcomeScreen.js      ← Initial empty state
│       ├── WelcomeScreen.module.css
│       └── WeatherIcons.js       ← All SVG weather icons
├── package.json
└── README.md
```

---

## API

Backend server `localhost:8080` pe hona chahiye.

**Endpoint:**
```
GET http://localhost:8080/weather/forecast?city=Agra&days=7
```

**Expected Response:**
```json
{
  "weatherResponse": {
    "city": "Agra",
    "region": "Uttar Pradesh",
    "country": "India",
    "condition": "Sunny",
    "temperatore": 38.5
  },
  "dayTemp": [
    { "date": "2026-06-11", "maxTemp": 40.0, "minTemp": 28.5 },
    ...
  ]
}
```
