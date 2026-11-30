import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Warehouse, 
  Sun, 
  BatteryCharging, 
  Boxes, 
  PackagePlus, 
  PackageCheck, 
  TrendingUp, 
  ArrowRight,
  Thermometer,
  Droplets,
  AlertCircle
} from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import { useStorage } from '../context/StorageContext';

export default function DashboardPage() {
  const { coldChambers, storageBatches, solarPowerUnit, farmers } = useStorage();

  const activeBatches = storageBatches.filter(b => b.Status === 'BatchStored');
  const totalVegetableWeight = activeBatches.reduce((acc, curr) => acc + curr.WeightKg, 0);
  const activeChambersCount = coldChambers.filter(c => c.State === 'CoolingActive').length;

  return (
    <PageContainer
      title="Solar Smart Mini Cold Storage Dashboard"
      subtitle="Operational surveillance and climate monitoring for North Eastern Region rural produce aggregation"
      actions={
        <div style={{ display: 'flex', gap: '8px' }}>
          <Link to="/store-produce" className="btn btn-primary-green">
            <PackagePlus size={16} />
            <span>Store Produce</span>
          </Link>
          <Link to="/retrieve-produce" className="btn btn-blue">
            <PackageCheck size={16} />
            <span>Retrieve Batch</span>
          </Link>
        </div>
      }
    >
      {/* Top Stat Cards */}
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-icon-wrapper green">
            <Warehouse size={24} />
          </div>
          <div>
            <div className="stat-value">{activeChambersCount} / {coldChambers.length}</div>
            <div className="stat-label">Active Cold Chambers</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper amber">
            <Sun size={24} />
          </div>
          <div>
            <div className="stat-value">{solarPowerUnit.SolarOutputKw} kW</div>
            <div className="stat-label">Solar Microgrid Output</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper blue">
            <Boxes size={24} />
          </div>
          <div>
            <div className="stat-value">{totalVegetableWeight} kg</div>
            <div className="stat-label">Produce Preserved</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper green">
            <TrendingUp size={24} />
          </div>
          <div>
            <div className="stat-value">98.2%</div>
            <div className="stat-label">Spoilage Prevention Rate</div>
          </div>
        </div>
      </div>

      {/* Grid Layout: Cold Chambers Overview + Solar Status */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '20px', marginBottom: '24px' }}>
        
        {/* Cold Chambers Status List */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <Warehouse size={20} color="var(--agri-green)" />
              Cold Chambers Climate Status
            </h2>
            <Link to="/chambers" className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '4px 10px' }}>
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {coldChambers.map(chamber => (
              <div 
                key={chamber.ChamberId}
                style={{
                  border: '1px solid var(--card-border)',
                  borderRadius: '6px',
                  padding: '12px 16px',
                  backgroundColor: '#FFFFFF',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--text-main)' }}>
                    {chamber.Name}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    Category: <strong>{chamber.VegetableCategory}</strong> • Capacity: {chamber.AvailableCapacityKg}/{chamber.TotalCapacityKg} kg free
                  </div>
                </div>

                <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                  <span className={`badge ${chamber.State === 'CoolingActive' ? 'badge-green' : chamber.State === 'PowerAlert' ? 'badge-red' : 'badge-gray'}`}>
                    {chamber.State}
                  </span>
                  <div style={{ fontSize: '0.82rem', display: 'flex', gap: '8px', color: 'var(--text-secondary)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                      <Thermometer size={14} color="#DC3545" /> {chamber.CurrentTemp}°C
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                      <Droplets size={14} color="#007BFF" /> {chamber.Humidity}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Solar & Battery Status */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <Sun size={20} color="var(--solar-amber)" />
              Solar Microgrid & Energy Unit
            </h2>
            <Link to="/solar-unit" className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '4px 10px' }}>
              Power Details <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ padding: '14px', backgroundColor: 'var(--page-bg)', borderRadius: '6px', border: '1px solid var(--card-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Operational Power Mode</span>
                <span className="badge badge-amber">{solarPowerUnit.PowerMode}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Solar Generation</span>
                <strong style={{ fontSize: '0.95rem' }}>{solarPowerUnit.SolarOutputKw} kW</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Battery Bank Level</span>
                <strong style={{ fontSize: '0.95rem', color: solarPowerUnit.BatteryChargePercent > 30 ? 'var(--agri-green)' : 'var(--danger-red)' }}>
                  {solarPowerUnit.BatteryChargePercent}%
                </strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Current Cooling Load</span>
                <strong style={{ fontSize: '0.95rem' }}>{solarPowerUnit.CurrentLoadKw} kW</strong>
              </div>
            </div>

            <div style={{ padding: '12px 14px', backgroundColor: 'var(--agri-green-light)', borderRadius: '6px', border: '1px solid #C8E6C9', fontSize: '0.82rem', color: '#1B5E20' }}>
              <strong>UML Verification Check:</strong> Off-grid solar generation is sufficient. Mini cold storage cooling compressor is powered via 100% direct solar PV energy.
            </div>
          </div>
        </div>
      </div>

      {/* Recent Storage Batches Table */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">
            <Boxes size={20} color="var(--action-blue)" />
            Active Stored Vegetable Batches (StorageBatch Entity)
          </h2>
          <Link to="/batches" className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '4px 10px' }}>
            All Batches <ArrowRight size={14} />
          </Link>
        </div>

        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Batch ID</th>
                <th>Produce / Vegetable</th>
                <th>Farmer</th>
                <th>Chamber</th>
                <th>Weight (kg)</th>
                <th>Stored Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {storageBatches.slice(0, 5).map(batch => (
                <tr key={batch.BatchId}>
                  <td><strong>{batch.BatchId}</strong></td>
                  <td>{batch.VegetableName}</td>
                  <td>{batch.FarmerName}</td>
                  <td>{batch.ChamberId}</td>
                  <td>{batch.WeightKg} kg</td>
                  <td>{new Date(batch.EntryDate).toLocaleDateString()}</td>
                  <td>
                    <span className={`badge ${batch.Status === 'BatchStored' ? 'badge-green' : 'badge-gray'}`}>
                      {batch.Status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PageContainer>
  );
}
