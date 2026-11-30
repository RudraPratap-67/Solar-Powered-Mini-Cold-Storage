import React, { useState } from 'react';
import { Users, UserPlus, CheckCircle2, ShieldCheck, Tag } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import { useStorage } from '../context/StorageContext';
import { FarmerTypes } from '../data/mockData';

export default function FarmersPage() {
  const { farmers, currentFarmer, setCurrentFarmer, registerFarmer } = useStorage();
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [village, setVillage] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [farmerType, setFarmerType] = useState(FarmerTypes.SMALLHOLDER);
  const [fpoId, setFpoId] = useState('');
  const [bulkQuotaKg, setBulkQuotaKg] = useState('2000');
  const [successMsg, setSuccessMsg] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    if (!name || !village || !phoneNumber) return;
    const res = registerFarmer({
      name,
      village,
      phoneNumber,
      farmerType,
      fpoId: farmerType === FarmerTypes.FPO ? fpoId : null,
      bulkQuotaKg: farmerType === FarmerTypes.FPO ? bulkQuotaKg : 0
    });
    if (res.success) {
      setSuccessMsg(`Farmer ${res.farmer.Name} successfully registered with ID #${res.farmer.FarmerId}!`);
      setShowAddModal(false);
      setName('');
      setVillage('');
      setPhoneNumber('');
      setTimeout(() => setSuccessMsg(''), 4000);
    }
  };

  return (
    <PageContainer
      title="Farmer Registry & Subsidy Profiles"
      subtitle="Class Diagram: Farmer with subclasses SmallholderFarmer (+GetSubsidyRate) & FPOFarmer (+ApplyBulkDiscount)"
      actions={
        <button type="button" className="btn btn-primary-green" onClick={() => setShowAddModal(true)}>
          <UserPlus size={16} />
          <span>Register New Farmer (UML Method)</span>
        </button>
      }
    >
      {successMsg && (
        <div style={{ marginBottom: '20px', padding: '12px 16px', background: 'var(--agri-green-light)', border: '1px solid #C8E6C9', borderRadius: '6px', color: 'var(--agri-green)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckCircle2 size={18} />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Farmers Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginBottom: '24px' }}>
        {farmers.map(farmer => {
          const isSelected = currentFarmer && currentFarmer.FarmerId === farmer.FarmerId;
          const isSmallholder = farmer.FarmerType === FarmerTypes.SMALLHOLDER;

          return (
            <div 
              key={farmer.FarmerId} 
              className="card" 
              style={{ 
                border: isSelected ? '2px solid var(--agri-green)' : '1px solid var(--card-border)',
                backgroundColor: isSelected ? '#FAFDF9' : '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      Farmer ID: #{farmer.FarmerId}
                    </span>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-main)' }}>
                      {farmer.Name}
                    </h3>
                  </div>
                  <span className={`badge ${isSmallholder ? 'badge-green' : 'badge-amber'}`}>
                    {isSmallholder ? 'SmallholderFarmer' : 'FPOFarmer'}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                  <div>Village / Region: <strong>{farmer.Village}</strong></div>
                  <div>Phone: <strong>+91 {farmer.PhoneNumber}</strong></div>
                  {!isSmallholder && (
                    <div>FPO Association: <strong>{farmer.FpoName || `FPO #${farmer.FpoId}`}</strong></div>
                  )}
                  {!isSmallholder && (
                    <div>Bulk Quota Allocated: <strong>{farmer.BulkQuotaKg} kg</strong></div>
                  )}
                </div>

                <div style={{ padding: '10px 12px', background: '#F1F5F9', borderRadius: '6px', fontSize: '0.8rem', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600, color: '#1E293B' }}>
                    <Tag size={14} color="var(--agri-green)" />
                    {isSmallholder ? 'Smallholder Subsidy (GetSubsidyRate)' : 'FPO Bulk Rate (ApplyBulkDiscount)'}
                  </div>
                  <div style={{ color: 'var(--text-muted)', marginTop: '2px' }}>
                    {isSmallholder ? '20% subsidy off cold storage standard rate' : '30% volume discount on aggregated harvest'}
                  </div>
                </div>
              </div>

              <button
                type="button"
                className={`btn ${isSelected ? 'btn-primary-green' : 'btn-outline'}`}
                style={{ width: '100%', fontSize: '0.85rem' }}
                onClick={() => setCurrentFarmer(farmer)}
              >
                {isSelected ? 'Currently Active Farmer Session' : 'Set as Active Farmer'}
              </button>
            </div>
          );
        })}
      </div>

      {/* Add Farmer Modal */}
      {showAddModal && (
        <div className="card" style={{ maxWidth: '540px', margin: '0 auto', border: '2px solid var(--agri-green)' }}>
          <div className="card-header">
            <h3 className="card-title">
              <UserPlus size={18} color="var(--agri-green)" />
              Farmer.Register() Form
            </h3>
            <button className="btn btn-outline" style={{ padding: '2px 8px' }} onClick={() => setShowAddModal(false)}>✕</button>
          </div>

          <form onSubmit={handleRegister}>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>
                Full Name:
              </label>
              <input
                type="text"
                placeholder="e.g. Wanphrang Lyngdoh"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
                required
              />
            </div>

            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>
                Village / Cluster (NER):
              </label>
              <input
                type="text"
                placeholder="e.g. Cherrapunjee, East Khasi Hills"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
                required
              />
            </div>

            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>
                Phone Number (Integer):
              </label>
              <input
                type="tel"
                placeholder="e.g. 9862123456"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
                required
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>
                Farmer Type Classification:
              </label>
              <select
                value={farmerType}
                onChange={(e) => setFarmerType(e.target.value)}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
              >
                <option value={FarmerTypes.SMALLHOLDER}>SmallholderFarmer (Individual grower)</option>
                <option value={FarmerTypes.FPO}>FPOFarmer (Farmer Producer Organisation)</option>
              </select>
            </div>

            {farmerType === FarmerTypes.FPO && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>
                    FPO ID:
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 503"
                    value={fpoId}
                    onChange={(e) => setFpoId(e.target.value)}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>
                    Bulk Quota (kg):
                  </label>
                  <input
                    type="number"
                    value={bulkQuotaKg}
                    onChange={(e) => setBulkQuotaKg(e.target.value)}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
                  />
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-outline" onClick={() => setShowAddModal(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary-green">Register & Save</button>
            </div>
          </form>
        </div>
      )}
    </PageContainer>
  );
}
