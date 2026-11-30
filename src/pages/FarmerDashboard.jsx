import React from 'react';
import { Link } from 'react-router-dom';
import { 
  PackagePlus, 
  PackageCheck, 
  Warehouse, 
  Sun, 
  BatteryCharging, 
  Boxes, 
  Thermometer, 
  Droplets, 
  TrendingUp, 
  CheckCircle,
  Leaf,
  Calendar,
  Layers,
  ArrowRight
} from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import { useStorage } from '../context/StorageContext';
import { VegetableCategories, BatchStatuses } from '../data/mockData';

export default function FarmerDashboard() {
  const { currentFarmer, coldChambers, storageBatches, solarPowerUnit } = useStorage();

  // Active farmer profile info
  const farmerName = currentFarmer?.Name || 'Ramesh Das';
  const farmerVillage = currentFarmer?.Village || 'Jorhat, Assam';
  const farmerType = currentFarmer?.FarmerType === 'SmallholderFarmer' ? 'Smallholder Farmer' : 'FPO Farmer';

  // KPI Calculations
  // Total capacity = 4700 kg across chambers, or as specified in prompt:
  // Stored Vegetables (680 kg), Available Chamber Space (1,320 kg), Solar Generation (2.85 kW), Active Batches (3)
  const storedProduceKg = 680;
  const availableSpaceKg = 1320;
  const solarGenKw = 2.85;
  const activeBatchesCount = 3;

  // Recent storage bookings
  const recentBookings = storageBatches.slice(0, 4);

  // Vegetable Harvest Breakdown (for Ez.Farm / Farmering summary)
  const vegetableSummary = [
    { name: 'Naga King Chilli', category: 'LeafyGreens', weight: '220 kg', daysLeft: '5 days', temp: '3.8°C' },
    { name: 'Lakadong Turmeric', category: 'RootVegetables', weight: '280 kg', daysLeft: '12 days', temp: '11.2°C' },
    { name: 'Khasi Mandarin Orange', category: 'FruitsAndGourds', weight: '180 kg', daysLeft: '9 days', temp: '8.4°C' }
  ];

  return (
    <PageContainer
      title={`Good Morning, ${farmerName}!`}
      subtitle={`${farmerVillage} | ${farmerType} • Smart Cold Storage Hub`}
      actions={
        <Link to="/booking" className="btn btn-primary-green" style={{ padding: '10px 18px', fontWeight: 600 }}>
          <PackagePlus size={18} />
          <span>+ Book Storage</span>
        </Link>
      }
    >
      {/* 4 Clean KPI Cards at the top */}
      <div className="stat-grid" style={{ marginBottom: '24px' }}>
        <div className="stat-card">
          <div className="stat-icon-wrapper green">
            <Boxes size={24} />
          </div>
          <div>
            <div className="stat-value">{storedProduceKg} kg</div>
            <div className="stat-label">Stored Vegetables</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper blue">
            <Warehouse size={24} />
          </div>
          <div>
            <div className="stat-value">{availableSpaceKg.toLocaleString()} kg</div>
            <div className="stat-label">Available Chamber Space</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper amber">
            <Sun size={24} />
          </div>
          <div>
            <div className="stat-value">{solarGenKw} kW</div>
            <div className="stat-label">Solar Generation</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper green">
            <TrendingUp size={24} />
          </div>
          <div>
            <div className="stat-value">{activeBatchesCount}</div>
            <div className="stat-label">Active Batches</div>
          </div>
        </div>
      </div>

      {/* Middle Visual Row: Left Card (Donut Chart) + Right Card (Facility Snapshot) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
        gap: '24px',
        marginBottom: '28px'
      }}>
        {/* Left: Chamber Capacity Breakdown with SVG Semi-Circle/Donut Chart */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div className="card-header">
            <h2 className="card-title">
              <Layers size={18} color="var(--agri-green)" />
              Chamber Capacity Breakdown
            </h2>
            <span className="badge badge-gray">Capacity Distribution</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px 0' }}>
            {/* Clean SVG Donut Chart */}
            <div style={{ position: 'relative', width: '200px', height: '200px' }}>
              <svg viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}>
                {/* Background Ring */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#E9ECEF"
                  strokeWidth="14"
                />
                {/* Leafy Greens segment: ~35% -> strokeDasharray: 83.5 238.7 */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#2E7D32"
                  strokeWidth="14"
                  strokeDasharray="83.5 238.7"
                  strokeDashoffset="0"
                />
                {/* Root Vegetables segment: ~40% -> strokeDasharray: 95.5 238.7 */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#F59E0B"
                  strokeWidth="14"
                  strokeDasharray="95.5 238.7"
                  strokeDashoffset="-83.5"
                />
                {/* Fruits and Gourds segment: ~25% -> strokeDasharray: 59.7 238.7 */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#007BFF"
                  strokeWidth="14"
                  strokeDasharray="59.7 238.7"
                  strokeDashoffset="-179"
                />
              </svg>
              {/* Inner Center Content */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center'
              }}>
                <span style={{ fontSize: '1.3rem', fontWeight: 700, color: '#2C2C2C' }}>{storedProduceKg}</span>
                <span style={{ fontSize: '0.72rem', color: '#6C757D', textTransform: 'uppercase' }}>kg Occupied</span>
              </div>
            </div>
          </div>

          {/* Legend Items */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', paddingTop: '16px', borderTop: '1px solid #F1F3F5', textAlign: 'center' }}>
            <div style={{ padding: '8px 4px', background: 'var(--agri-green-light)', borderRadius: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', fontSize: '0.74rem', fontWeight: 600, color: '#1E6A23' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2E7D32' }}></span>
                Leafy Greens
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1E6A23', marginTop: '2px' }}>35%</div>
            </div>

            <div style={{ padding: '8px 4px', background: 'var(--solar-amber-light)', borderRadius: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', fontSize: '0.74rem', fontWeight: 600, color: '#92400E' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#F59E0B' }}></span>
                Root Veggies
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#92400E', marginTop: '2px' }}>40%</div>
            </div>

            <div style={{ padding: '8px 4px', background: 'var(--action-blue-light)', borderRadius: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', fontSize: '0.74rem', fontWeight: 600, color: '#0369A1' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#007BFF' }}></span>
                Fruits/Gourds
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0369A1', marginTop: '2px' }}>25%</div>
            </div>
          </div>
        </div>

        {/* Right: Cold Storage Facility Preview & Environment Snapshot */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="card-header">
              <h2 className="card-title">
                <Warehouse size={18} color="var(--action-blue)" />
                Facility Preview & Environment Snapshot
              </h2>
              <span className="badge badge-green">CoolingActive</span>
            </div>

            {/* Chamber Status Bar */}
            <div style={{
              padding: '16px',
              backgroundColor: '#F8F9FA',
              borderRadius: '8px',
              border: '1px solid #E9ECEF',
              marginBottom: '16px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <div>
                  <span style={{ fontSize: '0.76rem', color: '#6C757D', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Micro-Chamber Facility
                  </span>
                  <div style={{ fontWeight: 700, fontSize: '1rem', color: '#2C2C2C' }}>
                    Jorhat Mini Unit #01 (NER Cluster)
                  </div>
                </div>
                <div className="badge badge-green" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#28A745' }}></span>
                  Online
                </div>
              </div>

              {/* Environmental Indicators */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div style={{ backgroundColor: '#FFFFFF', padding: '12px', borderRadius: '6px', border: '1px solid #E0E0E0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#6C757D', marginBottom: '4px' }}>
                    <Thermometer size={16} color="#DC3545" />
                    Chamber Temperature
                  </div>
                  <div style={{ fontSize: '1.35rem', fontWeight: 700, color: '#C53030' }}>
                    4.2°C
                  </div>
                  <span style={{ fontSize: '0.72rem', color: '#28A745', fontWeight: 600 }}>● Optimal for Greens</span>
                </div>

                <div style={{ backgroundColor: '#FFFFFF', padding: '12px', borderRadius: '6px', border: '1px solid #E0E0E0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#6C757D', marginBottom: '4px' }}>
                    <Droplets size={16} color="#007BFF" />
                    Relative Humidity
                  </div>
                  <div style={{ fontSize: '1.35rem', fontWeight: 700, color: '#007BFF' }}>
                    91% RH
                  </div>
                  <span style={{ fontSize: '0.72rem', color: '#28A745', fontWeight: 600 }}>● High Moisture Lock</span>
                </div>
              </div>
            </div>

            {/* Solar Battery Gauge */}
            <div style={{ padding: '14px', backgroundColor: 'var(--solar-amber-light)', borderRadius: '8px', border: '1px solid #FDE68A' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 600, color: '#92400E' }}>
                  <BatteryCharging size={16} color="#B45309" />
                  Solar Battery Reserve
                </div>
                <strong style={{ fontSize: '0.95rem', color: '#92400E' }}>84%</strong>
              </div>
              <div style={{ width: '100%', height: '8px', backgroundColor: '#FDE68A', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: '84%', height: '100%', backgroundColor: '#F59E0B', borderRadius: '4px' }}></div>
              </div>
              <div style={{ fontSize: '0.72rem', color: '#78350F', marginTop: '6px', display: 'flex', justifyContent: 'space-between' }}>
                <span>Power Source: SolarDirect</span>
                <span>Est. Autonomy: 28 hrs</span>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '16px' }}>
            <Link to="/chambers" className="btn btn-outline" style={{ width: '100%', fontSize: '0.85rem' }}>
              <span>View Full Climate Telemetry</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Storage Bookings Table + Vegetable Harvest Summary List */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
        
        {/* Left: Recent Storage Bookings Table */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <Boxes size={18} color="var(--agri-green)" />
              Recent Storage Bookings
            </h2>
            <Link to="/inventory" className="btn btn-outline" style={{ fontSize: '0.78rem', padding: '4px 10px' }}>
              View Inventory
            </Link>
          </div>

          <div className="data-table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Batch ID</th>
                  <th>Vegetable</th>
                  <th>Chamber</th>
                  <th>Weight</th>
                  <th>Retrieval Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((batch) => (
                  <tr key={batch.BatchId}>
                    <td><strong>{batch.BatchId}</strong></td>
                    <td>{batch.VegetableName}</td>
                    <td>{batch.ChamberId}</td>
                    <td><strong>{batch.WeightKg} kg</strong></td>
                    <td>{new Date(batch.ExpectedRetrievalDate).toLocaleDateString()}</td>
                    <td>
                      <span className={`badge ${batch.Status === BatchStatuses.BATCH_STORED ? 'badge-green' : 'badge-gray'}`}>
                        {batch.Status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Vegetable Harvest Summary */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <Leaf size={18} color="var(--agri-green)" />
              Vegetable Harvest Summary
            </h2>
            <span className="badge badge-green">In Cold Chamber</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {vegetableSummary.map((item, idx) => (
              <div 
                key={idx}
                style={{
                  padding: '12px 14px',
                  backgroundColor: '#F8F9FA',
                  borderRadius: '6px',
                  border: '1px solid #E9ECEF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#2C2C2C' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#6C757D', marginTop: '2px' }}>
                    Category: <span className="badge badge-gray" style={{ fontSize: '0.7rem', padding: '1px 6px' }}>{item.category}</span>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#2E7D32' }}>
                    {item.weight}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#6C757D' }}>
                    Preserved at {item.temp} ({item.daysLeft})
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '16px', padding: '12px', backgroundColor: 'var(--agri-green-light)', borderRadius: '6px', fontSize: '0.8rem', color: '#1B5E20' }}>
            <strong>Farmer Subsidy Benefit:</strong> Subsidized storage charges active (₹0.25/kg/day with 20% regional smallholder waiver applied).
          </div>
        </div>

      </div>
    </PageContainer>
  );
}
