// src/components/CoinList.js

import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CoinList.css';

const CoinList = ({ coins }) => {
  const navigate = useNavigate();

  // ✅ Watchlist function (ADDED)
  const addToWatchlist = (coin) => {
    const existing = JSON.parse(localStorage.getItem("watchlist")) || [];

    const alreadyAdded = existing.find((c) => c.id === coin.id);

    if (!alreadyAdded) {
      localStorage.setItem("watchlist", JSON.stringify([...existing, coin]));
      alert("Added to Watchlist ✅");
    } else {
      alert("Already in Watchlist ⚠️");
    }
  };

  // 🔹 Loading check
  if (!coins || coins.length === 0) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div className="table-container">
      <table className="crypto-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Symbol</th>
            <th>Price (USD)</th>
            <th>Market Cap</th>
            <th>24h Change</th>
            <th>Watchlist</th> {/* ✅ NEW COLUMN */}
          </tr>
        </thead>
        <tbody>
          {coins.map((coin) => (
            <tr
              key={coin.id}
              onClick={() => navigate(`/coin/${coin.id}`)}
              className="clickable-row"
            >
              <td>{coin.name || "N/A"}</td>

              <td>{coin.symbol ? coin.symbol.toUpperCase() : "N/A"}</td>

              <td>
                ${coin.current_price ? coin.current_price.toFixed(2) : "0.00"}
              </td>

              <td>
                ${coin.market_cap ? coin.market_cap.toLocaleString() : "0"}
              </td>

              <td
                style={{
                  color:
                    coin.price_change_percentage_24h > 0 ? "green" : "red",
                }}
              >
                {coin.price_change_percentage_24h
                  ? coin.price_change_percentage_24h.toFixed(2)
                  : "0.00"}
                %
              </td>

              {/* ⭐ WATCHLIST BUTTON */}
              <td>
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // prevent row click
                    addToWatchlist(coin);
                  }}
                >
                  ⭐
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CoinList;