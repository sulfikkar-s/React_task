import { useState } from 'react'
import './App.css'


function App() {
  const [theme, setTheme] = useState("🌞light");

  return (
    <div className={`Bot ${theme}`}>
      <h1>{theme.toUpperCase()} MODE</h1>

      <button
        className="theme-btn"
        onClick={() => setTheme(theme === "🌞light" ? "🌚dark" : "🌞light")}
      >
        Change Theme
      </button>
    </div>
  );
}

export default App;


