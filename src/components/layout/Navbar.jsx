import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sun, 
  BatteryCharging, 
  Bell, 
  User, 
  RotateCcw, 
  CheckCircle, 
  AlertTriangle,
  Zap,
  Leaf
} from 'lucide-react';
import { useStorage } from '../../context/StorageContext';

export default function Navbar() {
  const { 
    solarPowerUnit, 
    currentFarmer, 
    notifications, 
    markNotificationRead,
    resetToMockData 
  } = useStorage();

  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="top-navbar">
      {/* Brand Title matching Chapter 6 Report header */}
      <Link to="/dashboard" className="navbar-brand">
        <div className="navbar-brand-icon">
          <Leaf size={20} color="#1F2937" />
        </div>
        <div>
          <div className="navbar-title">Solar-Powered Smart Mini Cold Storage</div>
          <div className="navbar-subtitle">SIH26005 • North Eastern Region (NER) Vegetables</div>
        </div>
      </Link>

      {/* Right Side Status & Actions */}
      <div className="navbar-right">
        {/* Real-Time Solar Output Badge */}
        <div 
          className="badge badge-amber" 
          title={`Solar Array: ${solarPowerUnit.SolarOutputKw} kW | Mode: ${solarPowerUnit.PowerMode}`}
          style={{ padding: '6px 12px', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <Sun size={15} color="#D97706" />
          <span><strong>{solarPowerUnit.SolarOutputKw} kW</strong> Solar</span>
          <span style={{ color: '#9CA3AF' }}>|</span>
          <BatteryCharging size={15} color="#2563EB" />
          <span>{solarPowerUnit.BatteryChargePercent}%</span>
        </div>

        {/* Current Active Farmer Badge */}
        {currentFarmer && (
          <div 
            className="badge badge-green"
            style={{ padding: '6px 12px', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '6px' }}
            title={`Village: ${currentFarmer.Village}`}
          >
            <User size={14} />
            <span>{currentFarmer.Name} ({currentFarmer.FarmerType === 'SmallholderFarmer' ? 'Smallholder' : 'FPO'})</span>
          </div>
        )}

        {/* Notifications Dropdown Trigger */}
        <div style={{ position: 'relative' }}>
          <button 
            type="button"
            className="btn btn-outline"
            style={{ padding: '6px 10px', position: 'relative', borderRadius: '50%', width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={() => setShowNotifications(!showNotifications)}
            title="System Alerts & Notifications"
          >
            <Bell size={18} color="#4B5563" />
            {unreadCount > 0 && <span className="notification-dot"></span>}
          </button>

          {/* Notifications Modal/Dropdown */}
          {showNotifications && (
            <div 
              style={{
                position: 'absolute',
                top: '46px',
                right: '0',
                width: '340px',
                backgroundColor: '#FFFFFF',
                borderRadius: '8px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                border: '1px solid #E0E0E0',
                zIndex: 200,
                overflow: 'hidden'
              }}
            >
              <div style={{ padding: '12px 16px', background: '#F8F9FA', borderBottom: '1px solid #E0E0E0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '0.9rem', color: '#212529' }}>System Notifications</strong>
                <span className="badge badge-gray">{unreadCount} New</span>
              </div>
              <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                {notifications.length === 0 ? (
                  <div style={{ padding: '16px', textAlign: 'center', color: '#6C757D', fontSize: '0.85rem' }}>
                    No alerts at this moment
                  </div>
                ) : (
                  notifications.map(n => (
                    <div 
                      key={n.id}
                      onClick={() => markNotificationRead(n.id)}
                      style={{
                        padding: '12px 16px',
                        borderBottom: '1px solid #F1F3F5',
                        backgroundColor: n.read ? '#FFFFFF' : '#F0F9FF',
                        cursor: 'pointer',
                        transition: 'background 0.15s'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                        <strong style={{ fontSize: '0.85rem', color: '#1F2937' }}>{n.title}</strong>
                        <span style={{ fontSize: '0.72rem', color: '#9CA3AF' }}>{n.timestamp}</span>
                      </div>
                      <p style={{ fontSize: '0.8rem', color: '#4B5563', margin: 0 }}>{n.message}</p>
                    </div>
                  ))
                )}
              </div>
              <div style={{ padding: '8px 12px', background: '#F8F9FA', borderTop: '1px solid #E0E0E0', textAlign: 'center' }}>
                <button 
                  className="btn btn-outline" 
                  style={{ fontSize: '0.78rem', padding: '4px 8px', width: '100%' }}
                  onClick={() => setShowNotifications(false)}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Reset Mock Data for Viva Demos */}
        <button
          type="button"
          onClick={() => {
            if (window.confirm('Reset storage system to initial sample state for demonstration?')) {
              resetToMockData();
            }
          }}
          className="btn btn-outline"
          style={{ fontSize: '0.8rem', padding: '6px 12px' }}
          title="Reset to default mock data"
        >
          <RotateCcw size={14} />
          <span>Reset Demo</span>
        </button>
        {/* Logout Link */}
        <Link
          to="/"
          className="btn btn-outline"
          style={{ fontSize: '0.8rem', padding: '6px 12px' }}
          title="Return to Login Screen"
        >
          <span>Exit / Logout</span>
        </Link>
      </div>
    </header>
  );
}
