import React, { useEffect, useState } from "react";

const Watchlist = () => {
  const [coins, setCoins] = useState([]);

  // Load data from localStorage
  useEffect(() => {
    const storedCoins = JSON.parse(localStorage.getItem("watchlist")) || [];
    setCoins(storedCoins);
  }, []);

  // ❌ Remove from watchlist
  const removeFromWatchlist = (id) => {
    const updated = coins.filter((coin) => coin.id !== id);
    setCoins(updated);
    localStorage.setItem("watchlist", JSON.stringify(updated));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>⭐ My Watchlist</h2>

      {coins.length === 0 ? (
        <p>No coins added</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {coins.map((coin) => (
              <tr key={coin.id}>
                <td>{coin.name}</td>

                <td>
                  ${coin.current_price
                    ? coin.current_price.toFixed(2)
                    : "0.00"}
                </td>

                <td>
                  <button onClick={() => removeFromWatchlist(coin.id)}>
                    ❌ Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Watchlist;