// src/App.js

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import CoinDetail from './components/CoinDetail';
import Watchlist from "./components/Watchlist";

function App() {
  // 🌙 Dark Mode State
  const [darkMode, setDarkMode] = useState(false);

  return (
    <Router>
      {/* Apply dark class */}
      <div className={darkMode ? "dark" : ""}>

        {/* Pass toggle to Navbar */}
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/coin/:id" element={<CoinDetail />} />
          <Route path="/watchlist" element={<Watchlist />} />
        </Routes>

      </div>
    </Router>
  );
}

export default App;