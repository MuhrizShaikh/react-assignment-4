import { useState } from 'react';
import './App.css';
import WeatherApp from './WeatherApp';
import ProductTable from './ProductTable';

function App() {
  const [activeTab, setActiveTab] = useState('weather');

  return (
    <div className="container">
      <nav className="navbar">
        <button 
          className={activeTab === 'weather' ? 'active-btn' : ''} 
          onClick={() => setActiveTab('weather')}
        >
          Weather App
        </button>
        <button 
          className={activeTab === 'table' ? 'active-btn' : ''} 
          onClick={() => setActiveTab('table')}
        >
          Product Table
        </button>
      </nav>

      <div className="content">
        {activeTab === 'weather' ? <WeatherApp /> : <ProductTable />}
      </div>
    </div>
  );
}

export default App;