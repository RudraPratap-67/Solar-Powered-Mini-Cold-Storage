import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Warehouse, 
  Boxes, 
  AlertTriangle, 
  Search, 
  Sliders, 
  CheckCircle2
} from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import { useStorage } from '../context/StorageContext';
import { FarmerTypes } from '../data/mockData';

export default function AdminPage() {
  const { coldChambers, regulateClimate } = useStorage();

  const [farmerSearch, setFarmerSearch] = useState('');
  const [selectedChamberEdit, setSelectedChamberEdit] = useState(null);
  const [editTemp, setEditTemp] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');

  // Admin KPI metrics as requested
  const totalFarmersCount = 24;
  const coldChambersCount = 3;
  const totalCapacityKg = 2000;
  const occupancyPercent = 62;
  const activeAlertsCount = 1;

  // Extended registered farmers list combining context and regional directory
  const adminFarmers = [
    {
      id: 101,
      name: 'Ramesh Das',
      village: 'Jorhat, Assam',
      type: FarmerTypes.SMALLHOLDER,
      phone: '9435112233',
      storedKg: 280,
      quotaKg: 500
    },
    {
      id: 102,
      name: 'Banteilang Nongrum',
      village: 'Nongpoh, Ri-Bhoi, Meghalaya',
      type: FarmerTypes.SMALLHOLDER,
      phone: '9862145890',
      storedKg: 220,
      quotaKg: 500
    },
    {
      id: 103,
      name: 'Priyanka Gogoi',
      village: 'Bokakhat, Golaghat, Assam',
      type: FarmerTypes.FPO,
      phone: '9435012345',
      storedKg: 500,
      quotaKg: 5000
    },
    {
      id: 104,
      name: 'Imnameren Jamir',
      village: 'Mokokchung, Nagaland',
      type: FarmerTypes.FPO,
      phone: '9436123456',
      storedKg: 300,
      quotaKg: 4000
    },
    {
      id: 105,
      name: 'Lalremruata Colney',
      village: 'Champhai, Mizoram',
      type: FarmerTypes.SMALLHOLDER,
      phone: '9862890123',
      storedKg: 0,
      quotaKg: 500
    },
    {
      id: 106,
      name: 'Tashi Wangchuk',
      village: 'Dirang, West Kameng, Arunachal Pradesh',
      type: FarmerTypes.SMALLHOLDER,
      phone: '9436892345',
      storedKg: 140,
      quotaKg: 500
    }
  ];

  const filteredFarmers = adminFarmers.filter(f => 
    f.name.toLowerCase().includes(farmerSearch.toLowerCase()) ||
    f.village.toLowerCase().includes(farmerSearch.toLowerCase()) ||
    String(f.id).includes(farmerSearch)
  );

  const handleUpdateClimate = (e) => {
    e.preventDefault();
    if (selectedChamberEdit && editTemp) {
      regulateClimate(selectedChamberEdit.ChamberId, editTemp);
      setActionSuccess(`Target temperature for ${selectedChamberEdit.ChamberId} updated to ${editTemp}°C.`);
      setSelectedChamberEdit(null);
      setEditTemp('');
      setTimeout(() => setActionSuccess(''), 4000);
    }
  };

  return (
    <PageContainer
      title="Admin & Facility Control Console"
      subtitle="Operational oversight, regional farmer registry & cold chamber regulation (UML StorageController)"
      actions={
        <div className="badge badge-green" style={{ padding: '8px 14px', fontSize: '0.82rem' }}>
          <ShieldCheck size={16} />
          <span>Operator ID: #ADM-NER-01</span>
        </div>
      }
    >
      {/* 4 KPI Cards at Top */}
      <div className="stat-grid" style={{ marginBottom: '24px' }}>
        <div className="stat-card">
          <div className="stat-icon-wrapper green">
            <Users size={24} />
          </div>
          <div>
            <div className="stat-value">Total Farmers: {totalFarmersCount}</div>
            <div className="stat-label">Registered Across 4 NER Clusters</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper blue">
            <Warehouse size={24} />
          </div>
          <div>
            <div className="stat-value">Cold Chambers: {coldChambersCount}</div>
            <div className="stat-label">Active Microgrid Units</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper amber">
            <Boxes size={24} />
          </div>
          <div>
            <div className="stat-value">{totalCapacityKg.toLocaleString()} kg</div>
            <div className="stat-label">Total Capacity ({occupancyPercent}% Occupied)</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper amber">
            <AlertTriangle size={24} />
          </div>
          <div>
            <div className="stat-value" style={{ color: '#D97706' }}>Active Alerts: {activeAlertsCount}</div>
            <div className="stat-label">System Warnings Under Watch</div>
          </div>
        </div>
      </div>

      {actionSuccess && (
        <div style={{
          marginBottom: '20px',
          padding: '12px 18px',
          backgroundColor: '#D4EDDA',
          border: '1px solid #C3E6CB',
          borderRadius: '8px',
          color: '#155724',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <CheckCircle2 size={18} />
          <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{actionSuccess}</span>
        </div>
      )}

      {/* Table 1: Registered NER Farmers */}
      <div className="card" style={{ marginBottom: '28px' }}>
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Users size={18} color="var(--agri-green)" />
            <h2 className="card-title" style={{ margin: 0 }}>Registered NER Farmers</h2>
          </div>
          <div style={{ position: 'relative', width: '240px' }}>
            <input
              type="text"
              placeholder="Search farmer name or village..."
              value={farmerSearch}
              onChange={(e) => setFarmerSearch(e.target.value)}
              style={{
                width: '100%',
                padding: '6px 12px 6px 32px',
                borderRadius: '6px',
                border: '1px solid #CED4DA',
                fontSize: '0.82rem'
              }}
            />
            <Search size={14} color="#6C757D" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
          </div>
        </div>

        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Farmer ID</th>
                <th>Name</th>
                <th>Village</th>
                <th>Type</th>
                <th>Phone Number</th>
                <th>Stored Kg</th>
                <th>Subsidy Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredFarmers.map((f) => {
                const isSmallholder = f.type === FarmerTypes.SMALLHOLDER;
                return (
                  <tr key={f.id}>
                    <td><strong>#{f.id}</strong></td>
                    <td style={{ fontWeight: 600 }}>{f.name}</td>
                    <td style={{ color: '#495057' }}>{f.village}</td>
                    <td>
                      <span className={`badge ${isSmallholder ? 'badge-green' : 'badge-amber'}`}>
                        {isSmallholder ? 'SmallholderFarmer' : 'FPOFarmer'}
                      </span>
                    </td>
                    <td>+91 {f.phone}</td>
                    <td>
                      <strong style={{ color: f.storedKg > 0 ? '#2E7D32' : '#6C757D' }}>
                        {f.storedKg} kg
                      </strong>
                    </td>
                    <td>
                      <span style={{ fontSize: '0.78rem', color: isSmallholder ? '#2E7D32' : '#D97706', fontWeight: 600 }}>
                        {isSmallholder ? '20% NER Subsidy' : '30% FPO Bulk Rate'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Table 2: Cold Chamber Control Status */}
      <div className="card">
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Warehouse size={18} color="var(--action-blue)" />
            <h2 className="card-title" style={{ margin: 0 }}>Cold Chamber Control Status</h2>
          </div>
          <span className="badge badge-green">StorageController Active</span>
        </div>

        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Chamber ID</th>
                <th>Category</th>
                <th>Target Temp</th>
                <th>Current Temp</th>
                <th>State</th>
                <th>Available Kg</th>
                <th>Capacity Fill</th>
                <th style={{ textAlign: 'center' }}>Regulation Control</th>
              </tr>
            </thead>
            <tbody>
              {coldChambers.slice(0, 3).map((chamber) => {
                const usedKg = chamber.TotalCapacityKg - chamber.AvailableCapacityKg;
                const percent = Math.round((usedKg / chamber.TotalCapacityKg) * 100);

                return (
                  <tr key={chamber.ChamberId}>
                    <td><strong style={{ color: '#007BFF' }}>{chamber.ChamberId}</strong></td>
                    <td>
                      <span className="badge badge-gray">{chamber.VegetableCategory}</span>
                    </td>
                    <td><strong>{chamber.TargetTemp}°C</strong></td>
                    <td style={{ color: '#28A745', fontWeight: 600 }}>{chamber.CurrentTemp}°C</td>
                    <td>
                      <span className={`badge ${chamber.State === 'CoolingActive' ? 'badge-green' : 'badge-amber'}`}>
                        {chamber.State}
                      </span>
                    </td>
                    <td>
                      <strong>{chamber.AvailableCapacityKg} / {chamber.TotalCapacityKg} kg</strong>
                    </td>
                    <td style={{ minWidth: '120px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <div style={{ flex: 1, height: '6px', backgroundColor: '#E9ECEF', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ width: `${percent}%`, height: '100%', backgroundColor: percent > 75 ? '#DC3545' : '#28A745' }}></div>
                        </div>
                        <span style={{ fontSize: '0.74rem', color: '#6C757D' }}>{percent}%</span>
                      </div>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button
                        type="button"
                        className="btn btn-outline"
                        style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                        onClick={() => {
                          setSelectedChamberEdit(chamber);
                          setEditTemp(chamber.TargetTemp);
                        }}
                      >
                        <Sliders size={13} />
                        <span>Adjust Temp</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Adjust Climate Modal/Drawer */}
      {selectedChamberEdit && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 999,
          padding: '16px'
        }}>
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '10px',
            maxWidth: '440px',
            width: '100%',
            padding: '24px',
            boxShadow: '0 8px 30px rgba(0,0,0,0.2)'
          }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '6px' }}>
              Adjust Target Temperature ({selectedChamberEdit.ChamberId})
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#6C757D', marginBottom: '16px' }}>
              UML Method: <code>StorageController.RegulateClimate(ChamberId)</code>
            </p>

            <form onSubmit={handleUpdateClimate}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                  Target Temperature (°C):
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={editTemp}
                  onChange={(e) => setEditTemp(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #CED4DA', fontSize: '0.9rem' }}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setSelectedChamberEdit(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary-green">
                  Apply Regulation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </PageContainer>
  );
}
