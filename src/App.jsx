import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { StorageProvider } from './context/StorageContext';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';

// Page Views
import LoginPage from './pages/LoginPage';
import FarmerDashboard from './pages/FarmerDashboard';
import StorageBookingPage from './pages/StorageBookingPage';
import InventoryPage from './pages/InventoryPage';
import MonitoringPage from './pages/MonitoringPage';
import AdminPage from './pages/AdminPage';
import ChambersPage from './pages/ChambersPage';
import StoreProducePage from './pages/StoreProducePage';
import RetrieveProducePage from './pages/RetrieveProducePage';
import BatchesPage from './pages/BatchesPage';
import SolarUnitPage from './pages/SolarUnitPage';
import AnalyticsPage from './pages/AnalyticsPage';
import FarmersPage from './pages/FarmersPage';

function LayoutWrapper() {
  const location = useLocation();
  // Don't render top navbar and sidebar on the login page
  const isLoginPage = location.pathname === '/' || location.pathname === '/login';

  if (isLoginPage) {
    return (
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  return (
    <div className="app-layout">
      {/* Top Dark Charcoal Header Bar (#2C2C2C) */}
      <Navbar />

      <div className="main-wrapper">
        {/* Reusable Sidebar Navigation */}
        <Sidebar />

        {/* Application Routed Views */}
        <main style={{ flex: 1, overflowY: 'auto' }}>
          <Routes>
            <Route path="/dashboard" element={<FarmerDashboard />} />
            <Route path="/booking" element={<StorageBookingPage />} />
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/monitoring" element={<MonitoringPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/chambers" element={<ChambersPage />} />
            <Route path="/store-produce" element={<StoreProducePage />} />
            <Route path="/retrieve-produce" element={<RetrieveProducePage />} />
            <Route path="/batches" element={<BatchesPage />} />
            <Route path="/solar-unit" element={<SolarUnitPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/farmers" element={<FarmersPage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <StorageProvider>
      <BrowserRouter>
        <LayoutWrapper />
      </BrowserRouter>
    </StorageProvider>
  );
}
