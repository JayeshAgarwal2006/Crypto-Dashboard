// src/components/CoinDetail.js

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import './CoinDetail.css';
import CoinChart from "./CoinChart";

const CoinDetail = () => {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  <CoinChart coinId={id} />

  useEffect(() => {
    axios.get(`https://api.coingecko.com/api/v3/coins/${id}`)
      .then(res => setCoin(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!coin) return <div>Loading...</div>;

  return (
    <div className="coin-detail">
      <h2>{coin.name} ({coin.symbol.toUpperCase()})</h2>
      <img src={coin.image.large} alt={coin.name} className="coin-image" />
      <p dangerouslySetInnerHTML={{ __html: coin.description.en.split(". ")[0] + '.' }}></p>
      <ul>
        <li><strong>Current Price:</strong> ${coin.market_data.current_price.usd}</li>
        <li><strong>Market Cap:</strong> ${coin.market_data.market_cap.usd.toLocaleString()}</li>
        <li><strong>24h High:</strong> ${coin.market_data.high_24h.usd}</li>
        <li><strong>24h Low:</strong> ${coin.market_data.low_24h.usd}</li>
        <li><strong>Total Volume:</strong> ${coin.market_data.total_volume.usd.toLocaleString()}</li>
      </ul>
    </div>
  );
};

export default CoinDetail;
