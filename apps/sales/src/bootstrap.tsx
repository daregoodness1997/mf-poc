import React from 'react';
import ReactDOM from 'react-dom/client';
import SalesDashboard from './pages/SalesDashboard';
import './styles/sales.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <div style={{ padding: '1.5rem', background: '#f8fafc', minHeight: '100vh' }}>
      <SalesDashboard />
    </div>
  </React.StrictMode>
);
