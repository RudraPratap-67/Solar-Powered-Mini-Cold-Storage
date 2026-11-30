import React, { useState } from 'react';
import { Warehouse, Thermometer, Droplets, Sliders, CheckCircle2, AlertTriangle } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import { useStorage } from '../context/StorageContext';

export default function ChambersPage() {
  const { coldChambers, regulateClimate } = useStorage();
  const [selectedChamber, setSelectedChamber] = useState(null);
  const [newTargetTemp, setNewTargetTemp] = useState('');
  const [newHumidity, setNewHumidity] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleClimateUpdate = (e) => {
    e.preventDefault();
    if (!selectedChamber || !newTargetTemp) return;
    regulateClimate(selectedChamber.ChamberId, newTargetTemp, newHumidity || selectedChamber.Humidity);
    setFeedback(`Climate regulation applied to ${selectedChamber.ChamberId}: Target Temp set to ${newTargetTemp}°C.`);
    setSelectedChamber(null);
    setNewTargetTemp('');
    setNewHumidity('');
    setTimeout(() => setFeedback(''), 4000);
  };

  return (
    <PageContainer
      title="Cold Chambers Climate Surveillance"
      subtitle="Class: ColdChamber (+ChamberId, +Name, +TargetTemp, +CurrentTemp, +Humidity, +AvailableCapacityKg, +State)"
      actions={
        <div className="badge badge-green" style={{ padding: '8px 14px' }}>
          <span>Multi-Chamber Climate Regulated</span>
        </div>
      }
    >
      {feedback && (
        <div style={{ marginBottom: '20px', padding: '12px 16px', background: 'var(--agri-green-light)', border: '1px solid #C8E6C9', borderRadius: '6px', color: 'var(--agri-green)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckCircle2 size={18} />
          <span>{feedback}</span>
        </div>
      )}

      {/* Grid of Cold Chambers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        {coldChambers.map((chamber) => {
          const usedCapacity = chamber.TotalCapacityKg - chamber.AvailableCapacityKg;
          const usagePercent = Math.round((usedCapacity / chamber.TotalCapacityKg) * 100);

          return (
            <div key={chamber.ChamberId} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      ID: {chamber.ChamberId}
                    </span>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-main)', marginTop: '2px' }}>
                      {chamber.Name}
                    </h3>
                  </div>
                  <span className={`badge ${chamber.State === 'CoolingActive' ? 'badge-green' : chamber.State === 'PowerAlert' ? 'badge-red' : 'badge-gray'}`}>
                    {chamber.State}
                  </span>
                </div>

                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                  Vegetable Category: <strong>{chamber.VegetableCategory}</strong><br />
                  Location: {chamber.Location}
                </div>

                {/* Sensor Indicators */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                  <div style={{ background: '#FFF5F5', padding: '10px 12px', borderRadius: '6px', border: '1px solid #FED7D7' }}>
                    <div style={{ fontSize: '0.75rem', color: '#9B2C2C', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Thermometer size={14} /> Current Temp
                    </div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#C53030' }}>
                      {chamber.CurrentTemp}°C
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#742A2A' }}>
                      Target: {chamber.TargetTemp}°C
                    </div>
                  </div>

                  <div style={{ background: '#EBF8FF', padding: '10px 12px', borderRadius: '6px', border: '1px solid #BEE3F8' }}>
                    <div style={{ fontSize: '0.75rem', color: '#2B6CB0', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Droplets size={14} /> Humidity (RH)
                    </div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#2B6CB0' }}>
                      {chamber.Humidity}%
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#2C5282' }}>
                      Sensor: {chamber.SensorHealth}
                    </div>
                  </div>
                </div>

                {/* Capacity Progress Bar */}
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '6px' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Capacity Utilization</span>
                    <strong>{usedCapacity} / {chamber.TotalCapacityKg} kg ({usagePercent}%)</strong>
                  </div>
                  <div style={{ width: '100%', height: '8px', backgroundColor: '#E9ECEF', borderRadius: '4px', overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        width: `${usagePercent}%`, 
                        height: '100%', 
                        backgroundColor: usagePercent > 80 ? 'var(--danger-red)' : 'var(--agri-green)',
                        transition: 'width 0.3s' 
                      }} 
                    />
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    Available: {chamber.AvailableCapacityKg} kg
                  </div>
                </div>
              </div>

              {/* Method Trigger: StorageController.RegulateClimate */}
              <div>
                <button
                  type="button"
                  className="btn btn-blue"
                  style={{ width: '100%', fontSize: '0.85rem' }}
                  onClick={() => {
                    setSelectedChamber(chamber);
                    setNewTargetTemp(chamber.TargetTemp);
                    setNewHumidity(chamber.Humidity);
                  }}
                >
                  <Sliders size={15} />
                  <span>Regulate Climate (UML Method)</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Regulate Climate Modal / Drawer */}
      {selectedChamber && (
        <div className="card" style={{ maxWidth: '540px', margin: '0 auto', border: '2px solid var(--action-blue)' }}>
          <div className="card-header">
            <h3 className="card-title">
              <Sliders size={18} color="var(--action-blue)" />
              StorageController.RegulateClimate({selectedChamber.ChamberId})
            </h3>
            <button className="btn btn-outline" style={{ padding: '2px 8px' }} onClick={() => setSelectedChamber(null)}>✕</button>
          </div>
          <form onSubmit={handleClimateUpdate}>
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                Target Temperature (°C) for {selectedChamber.VegetableCategory}:
              </label>
              <input 
                type="number" 
                step="0.1" 
                value={newTargetTemp} 
                onChange={(e) => setNewTargetTemp(e.target.value)}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
                required 
              />
            </div>
            <div style={{ marginBottom: '18px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                Relative Humidity (%):
              </label>
              <input 
                type="number" 
                min="50" 
                max="99" 
                value={newHumidity} 
                onChange={(e) => setNewHumidity(e.target.value)}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-outline" onClick={() => setSelectedChamber(null)}>Cancel</button>
              <button type="submit" className="btn btn-primary-green">Save & Apply Regulation</button>
            </div>
          </form>
        </div>
      )}
    </PageContainer>
  );
}
