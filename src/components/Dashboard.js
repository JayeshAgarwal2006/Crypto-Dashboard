// src/components/Dashboard.js

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import CoinList from './CoinList';

const Dashboard = () => {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    axios
      .get('https://api.coingecko.com/api/v3/coins/markets', {
        params: { vs_currency: 'usd' },
      })
      .then((res) => setCoins(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h3 style={{ textAlign: 'center', margin: '20px' }}>Live Crypto Prices</h3>
      <CoinList coins={coins} />
    </div>
  );
};

export default Dashboard;
