import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Sun, Shield, User, Lock, Phone, MapPin, ArrowRight } from 'lucide-react';
import { useStorage } from '../context/StorageContext';
import { FarmerTypes } from '../data/mockData';

export default function LoginPage() {
  const navigate = useNavigate();
  const { farmers, setCurrentFarmer, registerFarmer } = useStorage();

  const [activeTab, setActiveTab] = useState('farmer-login'); // 'farmer-login' | 'farmer-reg' | 'admin-login'
  
  // Farmer Login form state
  const [selectedFarmerId, setSelectedFarmerId] = useState(farmers[0]?.FarmerId || 101);
  const [farmerPhone, setFarmerPhone] = useState(farmers[0]?.PhoneNumber || '9862145890');

  // Farmer Registration form state
  const [regName, setRegName] = useState('Ramesh Das');
  const [regVillage, setRegVillage] = useState('Jorhat, Assam');
  const [regPhone, setRegPhone] = useState('9435112233');
  const [regType, setRegType] = useState(FarmerTypes.SMALLHOLDER);

  // Admin Login state
  const [adminUsername, setAdminUsername] = useState('admin_ner');
  const [adminPassword, setAdminPassword] = useState('••••••••');

  const handleFarmerLogin = (e) => {
    e.preventDefault();
    const targetFarmer = farmers.find(f => f.FarmerId === parseInt(selectedFarmerId)) || farmers[0];
    setCurrentFarmer(targetFarmer);
    navigate('/dashboard');
  };

  const handleFarmerReg = (e) => {
    e.preventDefault();
    const res = registerFarmer({
      name: regName,
      village: regVillage,
      phoneNumber: regPhone,
      farmerType: regType,
      fpoId: regType === FarmerTypes.FPO ? 505 : null,
      bulkQuotaKg: regType === FarmerTypes.FPO ? 3000 : 0
    });
    if (res.success) {
      navigate('/dashboard');
    }
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    // Direct navigate to admin overview
    navigate('/admin');
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#F0FDF4', // soft green-tinted background
      backgroundImage: 'radial-gradient(#DCFCE7 1.5px, transparent 1.5px)',
      backgroundSize: '24px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px 16px'
    }}>
      <div style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        border: '1px solid #E0E0E0',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
        width: '100%',
        maxWidth: '480px',
        padding: '36px 32px'
      }}>
        {/* Brand Logo & Title */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '54px',
            height: '54px',
            borderRadius: '12px',
            backgroundColor: '#2E7D32',
            color: '#FFFFFF',
            marginBottom: '14px',
            boxShadow: '0 4px 10px rgba(46, 125, 50, 0.25)'
          }}>
            <Leaf size={28} />
          </div>
          <h1 style={{
            fontSize: '1.25rem',
            fontWeight: 700,
            color: '#2C2C2C',
            lineHeight: 1.35,
            marginBottom: '6px'
          }}>
            SIH26005: Solar-Powered Smart Mini Cold Storage System – NER
          </h1>
          <p style={{
            fontSize: '0.85rem',
            color: '#6C757D',
            margin: 0
          }}>
            Perishable Vegetable Preservation & Solar Microgrid Network
          </p>
        </div>

        {/* Tab Selection */}
        <div style={{
          display: 'flex',
          backgroundColor: '#F8F9FA',
          padding: '4px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #E9ECEF'
        }}>
          <button
            type="button"
            onClick={() => setActiveTab('farmer-login')}
            style={{
              flex: 1,
              padding: '8px 4px',
              border: 'none',
              borderRadius: '6px',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer',
              backgroundColor: activeTab === 'farmer-login' ? '#FFFFFF' : 'transparent',
              color: activeTab === 'farmer-login' ? '#2E7D32' : '#6C757D',
              boxShadow: activeTab === 'farmer-login' ? '0 2px 4px rgba(0,0,0,0.06)' : 'none',
              transition: 'all 0.15s ease'
            }}
          >
            Farmer Login
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('farmer-reg')}
            style={{
              flex: 1,
              padding: '8px 4px',
              border: 'none',
              borderRadius: '6px',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer',
              backgroundColor: activeTab === 'farmer-reg' ? '#FFFFFF' : 'transparent',
              color: activeTab === 'farmer-reg' ? '#2E7D32' : '#6C757D',
              boxShadow: activeTab === 'farmer-reg' ? '0 2px 4px rgba(0,0,0,0.06)' : 'none',
              transition: 'all 0.15s ease'
            }}
          >
            Registration
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('admin-login')}
            style={{
              flex: 1,
              padding: '8px 4px',
              border: 'none',
              borderRadius: '6px',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer',
              backgroundColor: activeTab === 'admin-login' ? '#FFFFFF' : 'transparent',
              color: activeTab === 'admin-login' ? '#2E7D32' : '#6C757D',
              boxShadow: activeTab === 'admin-login' ? '0 2px 4px rgba(0,0,0,0.06)' : 'none',
              transition: 'all 0.15s ease'
            }}
          >
            Admin Login
          </button>
        </div>

        {/* Farmer Login View */}
        {activeTab === 'farmer-login' && (
          <form onSubmit={handleFarmerLogin}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                Select Registered NER Farmer
              </label>
              <div style={{ position: 'relative' }}>
                <select
                  value={selectedFarmerId}
                  onChange={(e) => {
                    const id = e.target.value;
                    setSelectedFarmerId(id);
                    const f = farmers.find(fm => fm.FarmerId === parseInt(id));
                    if (f) setFarmerPhone(f.PhoneNumber);
                  }}
                  style={{
                    width: '100%',
                    padding: '10px 12px 10px 36px',
                    borderRadius: '8px',
                    border: '1px solid #D1D5DB',
                    fontSize: '0.88rem',
                    backgroundColor: '#FFFFFF',
                    color: '#1F2937'
                  }}
                >
                  {farmers.map(f => (
                    <option key={f.FarmerId} value={f.FarmerId}>
                      {f.Name} ({f.Village}) – {f.FarmerType === FarmerTypes.SMALLHOLDER ? 'Smallholder' : 'FPO'}
                    </option>
                  ))}
                </select>
                <User size={16} color="#6B7280" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
            </div>

            <div style={{ marginBottom: '22px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                Registered Mobile Number
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  value={farmerPhone}
                  onChange={(e) => setFarmerPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  style={{
                    width: '100%',
                    padding: '10px 12px 10px 36px',
                    borderRadius: '8px',
                    border: '1px solid #D1D5DB',
                    fontSize: '0.88rem'
                  }}
                  required
                />
                <Phone size={16} color="#6B7280" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
              <span style={{ fontSize: '0.74rem', color: '#6B7280', marginTop: '4px', display: 'block' }}>
                UML Authentication: Authenticate Farmer ID / Phone
              </span>
            </div>

            <button
              type="submit"
              className="btn btn-primary-green"
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '0.95rem',
                fontWeight: 600,
                borderRadius: '8px'
              }}
            >
              <span>Sign In to Dashboard</span>
              <ArrowRight size={18} />
            </button>
          </form>
        )}

        {/* Farmer Registration View */}
        {activeTab === 'farmer-reg' && (
          <form onSubmit={handleFarmerReg}>
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                Farmer Full Name
              </label>
              <input
                type="text"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="e.g. Ramesh Das"
                style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #D1D5DB', fontSize: '0.88rem' }}
                required
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                Village / Cluster (NER)
              </label>
              <input
                type="text"
                value={regVillage}
                onChange={(e) => setRegVillage(e.target.value)}
                placeholder="e.g. Jorhat, Assam"
                style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #D1D5DB', fontSize: '0.88rem' }}
                required
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                Phone Number
              </label>
              <input
                type="tel"
                value={regPhone}
                onChange={(e) => setRegPhone(e.target.value)}
                placeholder="10-digit mobile number"
                style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #D1D5DB', fontSize: '0.88rem' }}
                required
              />
            </div>

            <div style={{ marginBottom: '22px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                Classification Subtype (UML Class Diagram)
              </label>
              <select
                value={regType}
                onChange={(e) => setRegType(e.target.value)}
                style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #D1D5DB', fontSize: '0.88rem' }}
              >
                <option value={FarmerTypes.SMALLHOLDER}>SmallholderFarmer (20% Subsidy Rate)</option>
                <option value={FarmerTypes.FPO}>FPOFarmer (30% Bulk Discount Rate)</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary-green"
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '0.95rem',
                fontWeight: 600,
                borderRadius: '8px'
              }}
            >
              <span>Register & Enter Dashboard</span>
              <ArrowRight size={18} />
            </button>
          </form>
        )}

        {/* Admin Login View */}
        {activeTab === 'admin-login' && (
          <form onSubmit={handleAdminLogin}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                Admin Username / Operator ID
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  value={adminUsername}
                  onChange={(e) => setAdminUsername(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: '8px', border: '1px solid #D1D5DB', fontSize: '0.88rem' }}
                  required
                />
                <Shield size={16} color="#6B7280" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
            </div>

            <div style={{ marginBottom: '22px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                Security Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: '8px', border: '1px solid #D1D5DB', fontSize: '0.88rem' }}
                  required
                />
                <Lock size={16} color="#6B7280" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
              <span style={{ fontSize: '0.74rem', color: '#6B7280', marginTop: '4px', display: 'block' }}>
                Facility Manager / Technical Controller Access
              </span>
            </div>

            <button
              type="submit"
              className="btn btn-primary-green"
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '0.95rem',
                fontWeight: 600,
                borderRadius: '8px'
              }}
            >
              <span>Sign In as Admin</span>
              <ArrowRight size={18} />
            </button>
          </form>
        )}

        {/* Footer Note */}
        <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid #F1F3F5', textAlign: 'center' }}>
          <span style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>
            National Smart Agriculture Initiative • North Eastern Council (NEC)
          </span>
        </div>
      </div>
    </div>
  );
}
