import React, { useState, useEffect } from 'react';

function Header() {
  return (
    <header className="w-full bg-white/85 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50 px-6 py-4 mb-8 shadow-sm">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        {/* Logo y título */}
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-amber-500 via-indigo-500 to-indigo-600 p-2.5 rounded-xl text-white shadow-md shadow-indigo-100/50">
            {/* SVG Logo personalizado (tendencia alcista) */}
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 leading-tight">
              CryptoPulse
            </h1>
            <p className="text-xs text-slate-400 font-semibold tracking-wide">
              MONITOREO EN TIEMPO REAL
            </p>
          </div>
        </div>

        {/* Estado de API en vivo */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 px-3.5 py-1.5 rounded-full">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-bold text-emerald-700 hidden sm:inline">CoinGecko API Connect</span>
            <span className="text-xs font-bold text-emerald-700 sm:hidden">Online</span>
          </div>
        </div>
      </div>
    </header>
  );
}

function PrecioBTC() {
  const [cryptoData, setCryptoData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBitcoinData = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin'
      );

      if (!response.ok) {
        throw new Error('Error al conectar con la API de CoinGecko.');
      }

      const data = await response.json();
      setCryptoData(data[0]);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBitcoinData();
  }, []);

  if (loading && !cryptoData) {
    return (
      <div className="flex flex-col items-center justify-center p-8 space-y-4 w-full h-full bg-white rounded-2xl border border-slate-100 shadow-sm min-h-[350px]">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-600 font-medium text-sm animate-pulse">Cargando cotización de Bitcoin...</p>
      </div>
    );
  }

  if (error && !cryptoData) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 bg-red-50 border border-red-100 rounded-2xl w-full h-full min-h-[350px] shadow-sm">
        <p className="text-red-600 font-medium mb-4">Error: {error}</p>
        <button
          onClick={fetchBitcoinData}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold text-sm transition-colors duration-200 cursor-pointer shadow-sm shadow-red-200"
        >
          Reintentar
        </button>
      </div>
    );
  }

  if (!cryptoData) return null;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  const isNegative = cryptoData.price_change_percentage_24h < 0;

  return (
    <div className="w-full h-full p-6 rounded-2xl shadow-lg bg-white border border-slate-100 font-sans text-slate-800 flex flex-col justify-between min-h-[350px] hover:shadow-xl transition-all duration-300">
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <img src={cryptoData.image} alt="Bitcoin" className="w-11 h-11" />
            <div>
              <h2 className="text-xl font-bold m-0 flex items-center leading-tight text-slate-900">
                {cryptoData.name}
                <span className="text-xs text-amber-600 uppercase font-bold ml-2 bg-amber-50 px-2 py-0.5 rounded">
                  {cryptoData.symbol}
                </span>
              </h2>
              <span className="text-xs text-slate-400 font-medium">CoinGecko API</span>
            </div>
          </div>
          
          <button
            onClick={fetchBitcoinData}
            disabled={loading}
            className={`bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 px-3 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition duration-200 cursor-pointer ${
              loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <span className={loading ? 'animate-spin inline-block' : ''}>🔄</span>
            {loading ? 'Actualizando...' : 'Actualizar'}
          </button>
        </div>

        <div className="mb-6">
          <span className="text-slate-400 text-sm font-medium tracking-wide block">Precio Actual (USD)</span>
          <div className="text-4xl font-extrabold tracking-tight mt-1 text-slate-900">
            {formatCurrency(cryptoData.current_price)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
        <div>
          <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block">Var. 24h</span>
          <div className={`font-extrabold mt-1 text-base flex items-center gap-1 ${
            isNegative ? 'text-red-500' : 'text-emerald-500'
          }`}>
            <span>{isNegative ? '📉' : '📈'}</span>
            <span>{cryptoData.price_change_percentage_24h.toFixed(2)}%</span>
          </div>
        </div>
        
        <div>
          <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block">Cap. de Mercado</span>
          <div className="font-bold mt-1 text-sm text-slate-700">
            {formatCurrency(cryptoData.market_cap)}
          </div>
        </div>
        
        <div className="pt-2 border-t border-slate-200/50">
          <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block">Máximo 24h</span>
          <div className="font-bold mt-1 text-sm text-emerald-600">
            {formatCurrency(cryptoData.high_24h)}
          </div>
        </div>
        
        <div className="pt-2 border-t border-slate-200/50">
          <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block">Mínimo 24h</span>
          <div className="font-bold mt-1 text-sm text-red-600">
            {formatCurrency(cryptoData.low_24h)}
          </div>
        </div>
      </div>
    </div>
  );
}

function Ethereum() {
  const [cryptoData, setCryptoData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchEthereumData = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=ethereum'
      );

      if (!response.ok) {
        throw new Error('Error al conectar con la API de CoinGecko.');
      }

      const data = await response.json();
      setCryptoData(data[0]);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEthereumData();
  }, []);

  if (loading && !cryptoData) {
    return (
      <div className="flex flex-col items-center justify-center p-8 space-y-4 w-full h-full bg-white rounded-2xl border border-slate-100 shadow-sm min-h-[350px]">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-600 font-medium text-sm animate-pulse">Cargando cotización de Ethereum...</p>
      </div>
    );
  }

  if (error && !cryptoData) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 bg-red-50 border border-red-100 rounded-2xl w-full h-full min-h-[350px] shadow-sm">
        <p className="text-red-600 font-medium mb-4">Error: {error}</p>
        <button
          onClick={fetchEthereumData}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold text-sm transition-colors duration-200 cursor-pointer shadow-sm shadow-red-200"
        >
          Reintentar
        </button>
      </div>
    );
  }

  if (!cryptoData) return null;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  const isNegative = cryptoData.price_change_percentage_24h < 0;

  return (
    <div className="w-full h-full p-6 rounded-2xl shadow-lg bg-white border border-slate-100 font-sans text-slate-800 flex flex-col justify-between min-h-[350px] hover:shadow-xl transition-all duration-300">
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <img src={cryptoData.image} alt="Ethereum" className="w-11 h-11" />
            <div>
              <h2 className="text-xl font-bold m-0 flex items-center leading-tight text-slate-900">
                {cryptoData.name}
                <span className="text-xs text-indigo-600 uppercase font-bold ml-2 bg-indigo-50 px-2 py-0.5 rounded">
                  {cryptoData.symbol}
                </span>
              </h2>
              <span className="text-xs text-slate-400 font-medium">CoinGecko API</span>
            </div>
          </div>
          
          <button
            onClick={fetchEthereumData}
            disabled={loading}
            className={`bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 px-3 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition duration-200 cursor-pointer ${
              loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <span className={loading ? 'animate-spin inline-block' : ''}>🔄</span>
            {loading ? 'Actualizando...' : 'Actualizar'}
          </button>
        </div>

        <div className="mb-6">
          <span className="text-slate-400 text-sm font-medium tracking-wide block">Precio Actual (USD)</span>
          <div className="text-4xl font-extrabold tracking-tight mt-1 text-slate-900">
            {formatCurrency(cryptoData.current_price)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
        <div>
          <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block">Var. 24h</span>
          <div className={`font-extrabold mt-1 text-base flex items-center gap-1 ${
            isNegative ? 'text-red-500' : 'text-emerald-500'
          }`}>
            <span>{isNegative ? '📉' : '📈'}</span>
            <span>{cryptoData.price_change_percentage_24h.toFixed(2)}%</span>
          </div>
        </div>
        
        <div>
          <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block">Cap. de Mercado</span>
          <div className="font-bold mt-1 text-sm text-slate-700">
            {formatCurrency(cryptoData.market_cap)}
          </div>
        </div>
        
        <div className="pt-2 border-t border-slate-200/50">
          <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block">Máximo 24h</span>
          <div className="font-bold mt-1 text-sm text-emerald-600">
            {formatCurrency(cryptoData.high_24h)}
          </div>
        </div>
        
        <div className="pt-2 border-t border-slate-200/50">
          <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block">Mínimo 24h</span>
          <div className="font-bold mt-1 text-sm text-red-600">
            {formatCurrency(cryptoData.low_24h)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col md:flex-row gap-6 justify-center items-stretch p-6 max-w-5xl mx-auto w-full">
        <PrecioBTC />
        <Ethereum />
      </main>
    </div>
  );
}