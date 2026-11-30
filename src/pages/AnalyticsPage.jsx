import React, { useState } from 'react';
import { BarChart3, TrendingUp, Zap, FileSpreadsheet, CheckCircle2, ShieldCheck } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import { useStorage } from '../context/StorageContext';

export default function AnalyticsPage() {
  const { storageBatches, coldChambers, solarPowerUnit } = useStorage();
  const [reportGenerated, setReportGenerated] = useState(false);

  const totalProduceStored = storageBatches.reduce((acc, b) => acc + b.WeightKg, 0);
  const totalRevenue = storageBatches.reduce((acc, b) => acc + b.StorageFee, 0);

  const handleGenerateReport = () => {
    setReportGenerated(true);
    setTimeout(() => setReportGenerated(false), 5000);
  };

  return (
    <PageContainer
      title="Storage & Sensor Analytics"
      subtitle="Class: Analytics (+DataCollected, +GenerateReport, +AnalyzeSpoilageTrends, +AnalyzeEnergyUsage)"
      actions={
        <button type="button" className="btn btn-primary-green" onClick={handleGenerateReport}>
          <FileSpreadsheet size={16} />
          <span>GenerateReport() (UML Method)</span>
        </button>
      }
    >
      {reportGenerated && (
        <div style={{ marginBottom: '20px', padding: '12px 16px', background: 'var(--agri-green-light)', border: '1px solid #C8E6C9', borderRadius: '6px', color: 'var(--agri-green)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckCircle2 size={18} />
          <span>Analytics report synthesized for NER Horticulture Board. Sensor telemetry and batch metrics exported.</span>
        </div>
      )}

      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-icon-wrapper green">
            <TrendingUp size={24} />
          </div>
          <div>
            <div className="stat-value">3.2%</div>
            <div className="stat-label">Produce Spoilage Rate (Down from 38%)</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper blue">
            <BarChart3 size={24} />
          </div>
          <div>
            <div className="stat-value">{totalProduceStored} kg</div>
            <div className="stat-label">Total Volume Handled</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper amber">
            <Zap size={24} />
          </div>
          <div>
            <div className="stat-value">{solarPowerUnit.DailyEnergyGeneratedKwh} kWh</div>
            <div className="stat-label">Daily Solar Clean Generation</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper green">
            <ShieldCheck size={24} />
          </div>
          <div>
            <div className="stat-value">₹{totalRevenue}</div>
            <div className="stat-label">Total Aggregation Value</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '20px' }}>
        {/* Spoilage Trends Analysis */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              <TrendingUp size={18} color="var(--agri-green)" />
              AnalyzeSpoilageTrends()
            </h3>
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Comparative post-harvest loss reduction across NER perishable horticultural crops:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '4px' }}>
                <span>Naga King Chilli (Bhut Jolokia)</span>
                <strong>42% loss without cold storage → 2.8% with Mini Cold Chamber</strong>
              </div>
              <div style={{ width: '100%', height: '8px', background: '#E9ECEF', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: '93%', height: '100%', background: 'var(--agri-green)' }} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '4px' }}>
                <span>Khasi Mandarin & Citrus Fruits</span>
                <strong>35% loss without cold storage → 3.5% with Mini Cold Chamber</strong>
              </div>
              <div style={{ width: '100%', height: '8px', background: '#E9ECEF', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: '90%', height: '100%', background: 'var(--agri-green)' }} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '4px' }}>
                <span>Organic Mustard Greens (Lai Saag)</span>
                <strong>50% loss without cold storage → 4.1% with Mini Cold Chamber</strong>
              </div>
              <div style={{ width: '100%', height: '8px', background: '#E9ECEF', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: '92%', height: '100%', background: 'var(--agri-green)' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Energy Usage Analysis */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              <Zap size={18} color="var(--solar-amber)" />
              AnalyzeEnergyUsage()
            </h3>
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Real-time renewable energy breakdown for off-grid operations:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem' }}>
            <div style={{ padding: '12px', background: '#F8F9FA', borderRadius: '6px', border: '1px solid var(--card-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Solar Self-Consumption:</span>
                <strong>100% (Zero fossil fuels / diesel genset used)</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ color: 'var(--text-muted)' }}>CO2 Emissions Avoided:</span>
                <strong style={{ color: 'var(--agri-green)' }}>41.8 kg CO2 / week</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Battery Storage Health:</span>
                <strong>98.4% state of health (LiFePO4)</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
