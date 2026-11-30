import React from 'react';
import { 
  Sun, 
  BatteryCharging, 
  Zap, 
  ShieldCheck, 
  ToggleLeft, 
  ToggleRight, 
  Sliders, 
  CheckCircle2, 
  AlertTriangle 
} from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import { useStorage } from '../context/StorageContext';
import { PowerModes } from '../data/mockData';

export default function SolarUnitPage() {
  const { solarPowerUnit, switchPowerMode } = useStorage();

  const isBattery = solarPowerUnit.PowerMode === PowerModes.BATTERY_BACKUP;

  return (
    <PageContainer
      title="Solar Microgrid & Energy Unit"
      subtitle="Class: SolarPowerUnit (+SolarOutputKw, +BatteryChargePercent, +MonitorGeneration, +SwitchToBatteryBackup, +OptimizeLoad)"
      actions={
        <span className={`badge ${solarPowerUnit.Status === 'Optimal' ? 'badge-amber' : 'badge-red'}`} style={{ padding: '8px 14px' }}>
          {solarPowerUnit.Status === 'Optimal' ? 'Solar Direct Optimal' : 'Backup Mode Active'}
        </span>
      }
    >
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-icon-wrapper amber">
            <Sun size={24} />
          </div>
          <div>
            <div className="stat-value">{solarPowerUnit.SolarOutputKw} kW</div>
            <div className="stat-label">Current Solar PV Generation</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper blue">
            <BatteryCharging size={24} />
          </div>
          <div>
            <div className="stat-value">{solarPowerUnit.BatteryChargePercent}%</div>
            <div className="stat-label">Lithium Battery Bank Level</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper green">
            <Zap size={24} />
          </div>
          <div>
            <div className="stat-value">{solarPowerUnit.CurrentLoadKw} kW</div>
            <div className="stat-label">Compressor Cooling Load</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper amber">
            <ShieldCheck size={24} />
          </div>
          <div>
            <div className="stat-value">{solarPowerUnit.SolarInverterEfficiency}%</div>
            <div className="stat-label">MPPT Inverter Efficiency</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '20px' }}>
        {/* UML Method Controls */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              <Sliders size={18} color="var(--solar-amber)" />
              Power Management Controller (UML Methods)
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ padding: '16px', background: '#F8F9FA', borderRadius: '6px', border: '1px solid var(--card-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Power Source Mode:</span>
                <span className="badge badge-amber">{solarPowerUnit.PowerMode}</span>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0 0 12px 0' }}>
                Toggle between direct sunlight photovoltaic drive and off-grid battery energy backup.
              </p>
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  className={`btn ${!isBattery ? 'btn-solar' : 'btn-outline'}`}
                  style={{ flex: 1 }}
                  onClick={() => switchPowerMode(PowerModes.SOLAR_DIRECT)}
                >
                  <Sun size={15} />
                  <span>Solar Direct (Sunlight)</span>
                </button>
                <button
                  type="button"
                  className={`btn ${isBattery ? 'btn-blue' : 'btn-outline'}`}
                  style={{ flex: 1 }}
                  onClick={() => switchPowerMode(PowerModes.BATTERY_BACKUP)}
                >
                  <BatteryCharging size={15} />
                  <span>SwitchToBatteryBackup()</span>
                </button>
              </div>
            </div>

            <div style={{ padding: '14px', background: 'var(--agri-green-light)', borderRadius: '6px', border: '1px solid #C8E6C9', fontSize: '0.82rem', color: '#1B5E20' }}>
              <strong>UML Activity Diagram Rule:</strong> If Solar & Battery generation drops below threshold, StorageController triggers <code>Low Battery Alert</code> and halts new bookings until recharge.
            </div>
          </div>
        </div>

        {/* Technical Architecture Specs */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              <Sun size={18} color="var(--solar-amber)" />
              NER Off-Grid Micro-Cold Storage Specs
            </h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #F1F3F5' }}>
              <span style={{ color: 'var(--text-muted)' }}>Solar PV Capacity:</span>
              <strong>5.0 kW Monocrystalline Rooftop Array</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #F1F3F5' }}>
              <span style={{ color: 'var(--text-muted)' }}>Battery Storage Bank:</span>
              <strong>15 kWh LiFePO4 (Lithium Iron Phosphate)</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #F1F3F5' }}>
              <span style={{ color: 'var(--text-muted)' }}>Autonomy Backup:</span>
              <strong>36 Hours during heavy monsoon/cloud cover</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #F1F3F5' }}>
              <span style={{ color: 'var(--text-muted)' }}>Compressor Type:</span>
              <strong>Variable-Speed DC Inverter Refrigeration</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '4px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Grid Dependency:</span>
              <strong style={{ color: 'var(--agri-green)' }}>0% (100% Autonomous Solar Powered)</strong>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
