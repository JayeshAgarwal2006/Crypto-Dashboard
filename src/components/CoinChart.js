import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Filler,
  Tooltip,
} from "chart.js";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Filler,
  Tooltip
);

const CoinChart = ({ coinId }) => {
  const [chartData, setChartData] = useState([]);
  const [days, setDays] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`
      );
      const data = await res.json();
      setChartData(data.prices);
    };

    fetchData();
  }, [coinId, days]);

  const data = {
    labels: chartData.map((item) =>
      new Date(item[0]).toLocaleTimeString()
    ),
    datasets: [
      {
        data: chartData.map((item) => item[1]),
        borderColor: "#00ff88",
        backgroundColor: "rgba(0,255,136,0.15)",
        fill: true,
        tension: 0.4,
        pointRadius: 0, // 🔥 remove dots
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: {
        ticks: { color: "#aaa" },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
      y: {
        ticks: { color: "#aaa" },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
    },
  };

  return (
    <div className="chart-container">
      {/* 🔥 RANGE BUTTONS */}
      <div className="range-buttons">
        <button className={days === 1 ? "active" : ""} onClick={() => setDays(1)}>1D</button>
        <button className={days === 5 ? "active" : ""} onClick={() => setDays(5)}>5D</button>
        <button className={days === 30 ? "active" : ""} onClick={() => setDays(30)}>1M</button>
        <button className={days === 180 ? "active" : ""} onClick={() => setDays(180)}>6M</button>
        <button className={days === 365 ? "active" : ""} onClick={() => setDays(365)}>1Y</button>
      </div>

      <Line data={data} options={options} />

      {/* 🔥 EXTRA INFO (like your image) */}
      <div className="chart-info">
        <div>
          <p>Day Low</p>
          <h4>{Math.min(...chartData.map(i => i[1])).toFixed(2)}</h4>
        </div>
        <div>
          <p>Day High</p>
          <h4>{Math.max(...chartData.map(i => i[1])).toFixed(2)}</h4>
        </div>
      </div>
    </div>
  );
};

export default CoinChart;