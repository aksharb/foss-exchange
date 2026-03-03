import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function App() {
  const [data, setData] = useState([]);
  const [symbol, setSymbol] = useState('RELIANCE'); // Default to Reliance
  

// Function to fetch data from Python
const fetchData = (ticker) => {
  axios.get(`http://127.0.0.1:8000/api/stock/${ticker}`)
    .then(response => {
      const formatted = Object.entries(response.data.history).map(([date, price]) => ({
        date,
        price
      }));
      setData(formatted);
    })
    .catch(error => alert("Stock not found! Make sure it's a valid NSE ticker."));
};

// Run once when the page first loads
useEffect(() => {
  fetchData(symbol);
}, []);

  return (
    
    <div style={{ padding: '40px', backgroundColor: '#f4f4f9', minHeight: '100vh' }}>
      <h1 style={{ color: '#333' }}>Reliance Industries (NSE) - Last 1 Year</h1>
      <div style={{ marginBottom: '20px' }}>
  <input 
    type="text" 
    value={symbol} 
    onChange={(e) => setSymbol(e.target.value.toUpperCase())} 
    placeholder="Enter NSE Ticker (e.g. TCS)"
    style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc', marginRight: '10px' }}
  />
  <button 
    onClick={() => fetchData(symbol)}
    style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
  >
    Search NSE
  </button>
</div>
      <div style={{ width: '100%', height: 400, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" hide={true} /> 
            <YAxis domain={['auto', 'auto']} />
            <Tooltip />
            <Line type="monotone" dataKey="price" stroke="#007bff" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default App;