import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Pricing from './pages/Pricing';
import Calculator from './pages/Calculator';
import Dashboard from './pages/Dashboard';
import api from './services/api';

function App() {
  useEffect(() => {
    // Track visitor
    api.post('/analytics/visit').catch(err => console.error("Tracking Error:", err));
  }, []);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Pricing />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
