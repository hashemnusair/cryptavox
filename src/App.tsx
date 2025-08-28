import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { PortfolioProvider } from './contexts/PortfolioContext';
import { Layout } from './components/Layout/Layout';
import { LoginForm } from './components/Auth/LoginForm';
import { Dashboard } from './pages/Dashboard';
import { Portfolio } from './pages/Portfolio';
import { Markets } from './pages/Markets';
import { Transactions } from './pages/Transactions';
import { Deposit } from './pages/Deposit';
import { Withdraw } from './pages/Withdraw';
import { Settings } from './pages/Settings';

const AuthenticatedApp: React.FC = () => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <PortfolioProvider>
      <Layout>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/markets" element={<Markets />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/deposit" element={<Deposit />} />
          <Route path="/withdraw" element={<Withdraw />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Layout>
    </PortfolioProvider>
  );
};

const AuthFlow: React.FC = () => {
  const { user } = useAuth();
  if (user) return <Navigate to="/dashboard" replace />;
  return <LoginForm />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-slate-950">
          <Routes>
            <Route path="/auth" element={<AuthFlow />} />
            <Route path="/*" element={<AuthenticatedApp />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;