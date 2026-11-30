import React, { useState } from 'react';
import { 
  Sun, 
  Battery, 
  BatteryCharging, 
  BatteryWarning, 
  Thermometer, 
  Droplets, 
  Zap, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  Bell, 
  Layers,
  Cpu,
  Radio
} from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import { useStorage } from '../context/StorageContext';

export default function MonitoringPage() {
  const { solarPowerUnit } = useStorage();
  const [simulateAlert, setSimulateAlert] = useState(false);

  // Sensor cards data (ALAN IoT card style)
  const chamberSensors = [
    {
      id: 'CH-01',
      name: 'CH-01 Leafy Greens & Chillies',
      category: 'LeafyGreens',
      status: simulateAlert ? 'PowerAlert' : 'CoolingActive',
      statusType: simulateAlert ? 'danger' : 'success',
      batteryLevel: simulateAlert ? 18 : 84,
      temp: simulateAlert ? 8.9 : 4.2,
      tempColor: simulateAlert ? '#D97706' : '#28A745',
      tempTarget: 'Target: 3.5°C ± 1.0°C',
      humidity: 91.8,
      humidityColor: '#007BFF',
      humidityTarget: 'Target: 90% – 95% RH',
      sensorType: 'SHT35 Digital Sensor',
      lastPing: '2s ago'
    },
    {
      id: 'CH-02',
      name: 'CH-02 Root Vegetables (Turmeric/Ginger)',
      category: 'RootVegetables',
      status: 'CoolingActive',
      statusType: 'success',
      batteryLevel: 88,
      temp: 11.2,
      tempColor: '#28A745',
      tempTarget: 'Target: 11.0°C ± 1.5°C',
      humidity: 78.4,
      humidityColor: '#007BFF',
      humidityTarget: 'Target: 75% – 80% RH',
      sensorType: 'PT100 Industrial Probe',
      lastPing: '1s ago'
    },
    {
      id: 'CH-03',
      name: 'CH-03 Fruits & Citrus (Mandarin)',
      category: 'FruitsAndGourds',
      status: 'CoolingActive',
      statusType: 'success',
      batteryLevel: 92,
      temp: 8.4,
      tempColor: '#28A745',
      tempTarget: 'Target: 8.0°C ± 1.0°C',
      humidity: 85.0,
      humidityColor: '#007BFF',
      humidityTarget: 'Target: 82% – 86% RH',
      sensorType: 'SHT35 Digital Sensor',
      lastPing: '3s ago'
    }
  ];

  // Dynamic alerts list reflecting normal vs alert preview
  const alertsList = [
    ...(simulateAlert ? [{
      id: 'ALT-SIM-01',
      type: 'power',
      level: 'danger',
      title: 'Power Alert: Solar Irradiance Drop',
      desc: 'Chamber CH-01 switched to Battery Backup. Battery charge dropped to 18%.',
      time: 'Just now',
      color: '#DC3545',
      bgColor: '#F8D7DA'
    }] : []),
    {
      id: 'ALT-01',
      type: 'temp',
      level: 'success',
      title: 'Temperature Regulation Optimal',
      desc: 'Chamber CH-01 maintained at 4.2°C within preset leafy green thresholds.',
      time: '2 mins ago',
      color: '#28A745',
      bgColor: '#D4EDDA'
    },
    {
      id: 'ALT-02',
      type: 'humidity',
      level: 'info',
      title: 'Relative Humidity Saturated (91.8%)',
      desc: 'Ultrasonic misting cycle engaged to lock freshness of hill chillies.',
      time: '14 mins ago',
      color: '#007BFF',
      bgColor: '#E7F1FF'
    },
    {
      id: 'ALT-03',
      type: 'solar',
      level: 'warning',
      title: 'Solar Microgrid Peak Generation',
      desc: 'Array generating 2.85 kW. MPPT efficiency recorded at 96.5%.',
      time: '40 mins ago',
      color: '#F59E0B',
      bgColor: '#FEF3C7'
    },
    {
      id: 'ALT-04',
      type: 'booking',
      level: 'info',
      title: 'Batch Slot Allocated (CH-01)',
      desc: 'Produce deposit confirmed: 120 kg Naga King Chilli by Ramesh Das.',
      time: '1 hour ago',
      color: '#6C757D',
      bgColor: '#F1F3F5'
    }
  ];

  return (
    <PageContainer
      title="IoT Sensor Surveillance & Solar Flow"
      subtitle="Real-time multi-chamber telemetry & solar microgrid distribution monitoring"
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Top small badge requested */}
          <span className="badge badge-gray" style={{ padding: '6px 12px', fontSize: '0.78rem' }}>
            <Radio size={12} color="#007BFF" style={{ marginRight: '4px' }} />
            Simulated IoT & Solar Telemetry (OOM Project Prototype)
          </span>

          {/* Simple Toggle Button: Simulate Alert */}
          <button
            type="button"
            className={`btn ${simulateAlert ? 'btn-solar' : 'btn-outline'}`}
            style={{
              padding: '6px 14px',
              fontSize: '0.82rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              borderColor: simulateAlert ? '#D97706' : '#CED4DA'
            }}
            onClick={() => setSimulateAlert(!simulateAlert)}
            title="Toggle between normal operating telemetry and simulated warning alert state"
          >
            <AlertTriangle size={15} color={simulateAlert ? '#FFFFFF' : '#D97706'} />
            <span>{simulateAlert ? 'Active Alert (Simulated)' : 'Simulate Alert'}</span>
          </button>
        </div>
      }
    >
      {/* Alert Simulation Banner */}
      {simulateAlert && (
        <div style={{
          marginBottom: '20px',
          padding: '12px 18px',
          backgroundColor: '#FFF3CD',
          border: '1px solid #FFEEBA',
          borderRadius: '8px',
          color: '#856404',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <AlertTriangle size={20} color="#D97706" />
            <div>
              <strong>UML Warning State Triggered:</strong> PowerAlert simulated on Chamber CH-01 (Battery: 18%, Temp elevated to 8.9°C).
            </div>
          </div>
          <button
            type="button"
            className="btn btn-outline"
            style={{ padding: '3px 10px', fontSize: '0.75rem', backgroundColor: '#FFFFFF' }}
            onClick={() => setSimulateAlert(false)}
          >
            Reset to Normal
          </button>
        </div>
      )}

      {/* Row 1 — Cold Chamber Sensor Cards (ALAN IoT Style) */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#2C2C2C' }}>
            Cold Chamber Sensor Telemetry (ALAN IoT Architecture)
          </h2>
          <span style={{ fontSize: '0.8rem', color: '#6C757D' }}>
            3 Active Sensor Nodes • 1s Polling Cycle
          </span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px'
        }}>
          {chamberSensors.map((chamber) => (
            <div
              key={chamber.id}
              className="card"
              style={{
                border: chamber.status === 'PowerAlert' ? '2px solid #F59E0B' : '1px solid #E0E0E0',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.2s ease'
              }}
            >
              <div>
                {/* Header: ID, Name, Status Pill & Battery */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div>
                    <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#6C757D', letterSpacing: '0.5px' }}>
                      NODE: {chamber.id}
                    </span>
                    <h3 style={{ fontSize: '1.02rem', fontWeight: 700, color: '#2C2C2C', marginTop: '2px' }}>
                      {chamber.name}
                    </h3>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className={`badge ${chamber.status === 'CoolingActive' ? 'badge-green' : 'badge-amber'}`}>
                      {chamber.status}
                    </span>
                    <div 
                      style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.78rem', color: chamber.batteryLevel < 20 ? '#DC3545' : '#28A745', fontWeight: 600 }}
                      title={`Battery: ${chamber.batteryLevel}%`}
                    >
                      {chamber.batteryLevel < 20 ? <BatteryWarning size={16} /> : <Battery size={16} />}
                      <span>{chamber.batteryLevel}%</span>
                    </div>
                  </div>
                </div>

                {/* Large Side-by-Side Readings (ALAN IoT Style) */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '14px',
                  backgroundColor: '#F8F9FA',
                  borderRadius: '8px',
                  padding: '16px 14px',
                  marginBottom: '16px',
                  border: '1px solid #E9ECEF'
                }}>
                  {/* Temperature Reading */}
                  <div style={{ borderRight: '1px solid #E0E0E0', paddingRight: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#6C757D', marginBottom: '4px' }}>
                      <Thermometer size={16} color={chamber.tempColor} />
                      <span>Temperature</span>
                    </div>
                    <div style={{ fontSize: '1.75rem', fontWeight: 800, color: chamber.tempColor, lineHeight: 1.1 }}>
                      {chamber.temp}°C
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#6C757D', marginTop: '4px' }}>
                      {chamber.tempTarget}
                    </div>
                  </div>

                  {/* Humidity Reading */}
                  <div style={{ paddingLeft: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#6C757D', marginBottom: '4px' }}>
                      <Droplets size={16} color="#007BFF" />
                      <span>Humidity</span>
                    </div>
                    <div style={{ fontSize: '1.75rem', fontWeight: 800, color: chamber.humidityColor, lineHeight: 1.1 }}>
                      {chamber.humidity}%
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#6C757D', marginTop: '4px' }}>
                      {chamber.humidityTarget}
                    </div>
                  </div>
                </div>
              </div>

              {/* Sensor Node Hardware Specs */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '10px',
                borderTop: '1px solid #F1F3F5',
                fontSize: '0.75rem',
                color: '#6C757D'
              }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Cpu size={13} /> {chamber.sensorType}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#28A745' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#28A745' }}></span>
                  Telemetry: {chamber.lastPing}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — Solar Power Flow & Alerts (Origin Style) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
        gap: '24px'
      }}>
        {/* Left Card: Solar Energy Flow Diagram + 24-hr Load Curve */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <Sun size={18} color="var(--solar-amber)" />
              Solar Energy Flow Diagram (Origin Style)
            </h2>
            <span className="badge badge-amber">SolarDirect 100%</span>
          </div>

          {/* Flow Diagram Visual */}
          <div style={{
            backgroundColor: '#F8F9FA',
            borderRadius: '8px',
            border: '1px solid #E9ECEF',
            padding: '20px 16px',
            marginBottom: '20px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              position: 'relative'
            }}>
              {/* Node 1: Solar Panels */}
              <div style={{
                backgroundColor: '#FFFFFF',
                border: '2px solid #F59E0B',
                borderRadius: '8px',
                padding: '12px 14px',
                textAlign: 'center',
                boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
                minWidth: '110px'
              }}>
                <Sun size={24} color="#D97706" style={{ margin: '0 auto 4px' }} />
                <div style={{ fontSize: '0.75rem', color: '#6C757D' }}>Solar Panels</div>
                <strong style={{ fontSize: '1rem', color: '#D97706' }}>2.85 kW</strong>
              </div>

              {/* Connecting Arrow */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '0.7rem', color: '#28A745', fontWeight: 600 }}>98% PV</span>
                <ArrowRight size={22} color="#F59E0B" />
              </div>

              {/* Node 2: Power Controller */}
              <div style={{
                backgroundColor: '#FFFFFF',
                border: '2px solid #007BFF',
                borderRadius: '8px',
                padding: '12px 14px',
                textAlign: 'center',
                boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
                minWidth: '110px'
              }}>
                <Zap size={24} color="#007BFF" style={{ margin: '0 auto 4px' }} />
                <div style={{ fontSize: '0.75rem', color: '#6C757D' }}>MPPT Controller</div>
                <strong style={{ fontSize: '0.9rem', color: '#007BFF' }}>96.5% Eff.</strong>
              </div>

              {/* Connecting Branching Arrow */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '0.7rem', color: '#007BFF', fontWeight: 600 }}>Split</span>
                <ArrowRight size={22} color="#007BFF" />
              </div>

              {/* Node 3 & 4: Dual Load Output */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {/* Battery Bank */}
                <div style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #D1D5DB',
                  borderRadius: '6px',
                  padding: '8px 12px',
                  textAlign: 'center',
                  minWidth: '120px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', fontSize: '0.75rem', color: '#6C757D' }}>
                    <BatteryCharging size={14} color="#28A745" /> Battery Bank
                  </div>
                  <strong style={{ fontSize: '0.95rem', color: '#28A745' }}>84% Charge</strong>
                </div>

                {/* Cold Chambers */}
                <div style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #D1D5DB',
                  borderRadius: '6px',
                  padding: '8px 12px',
                  textAlign: 'center',
                  minWidth: '120px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', fontSize: '0.75rem', color: '#6C757D' }}>
                    <Layers size={14} color="#007BFF" /> Cold Chambers
                  </div>
                  <strong style={{ fontSize: '0.95rem', color: '#2C2C2C' }}>1.40 kW Load</strong>
                </div>
              </div>
            </div>
          </div>

          {/* 24-Hour Solar vs Cooling Load SVG Curve Chart */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#374151' }}>
                24-Hour Solar PV vs. Cooling Load Curve
              </span>
              <div style={{ display: 'flex', gap: '12px', fontSize: '0.72rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#F59E0B' }}></span>
                  Solar PV (kW)
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#007BFF' }}></span>
                  Chamber Load (kW)
                </span>
              </div>
            </div>

            {/* Clean SVG Area/Line Chart */}
            <div style={{ height: '140px', width: '100%' }}>
              <svg viewBox="0 0 500 130" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                {/* Horizontal Guide Lines */}
                <line x1="40" y1="20" x2="490" y2="20" stroke="#E9ECEF" strokeDasharray="3 3" />
                <line x1="40" y1="60" x2="490" y2="60" stroke="#E9ECEF" strokeDasharray="3 3" />
                <line x1="40" y1="100" x2="490" y2="100" stroke="#E9ECEF" strokeDasharray="3 3" />

                {/* Y-Axis Labels */}
                <text x="32" y="24" fontSize="9" fill="#9CA3AF" textAnchor="end">3 kW</text>
                <text x="32" y="64" fontSize="9" fill="#9CA3AF" textAnchor="end">2 kW</text>
                <text x="32" y="104" fontSize="9" fill="#9CA3AF" textAnchor="end">1 kW</text>

                {/* Solar Curve (Bell shape peaking at 12 PM) */}
                <path
                  d="M 40,110 Q 150,110 200,60 T 265,15 T 330,60 Q 380,110 490,110"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="3"
                />
                {/* Shading under solar curve */}
                <path
                  d="M 40,110 Q 150,110 200,60 T 265,15 T 330,60 Q 380,110 490,110 L 490,110 L 40,110 Z"
                  fill="rgba(245, 158, 11, 0.12)"
                />

                {/* Cooling Load Constant / Inverter Curve (Gentle ripple around 1.4 kW) */}
                <path
                  d="M 40,75 C 100,73 200,77 300,74 C 400,72 450,75 490,75"
                  fill="none"
                  stroke="#007BFF"
                  strokeWidth="2.5"
                  strokeDasharray="4 2"
                />

                {/* X-Axis Time Points */}
                <text x="40" y="125" fontSize="9" fill="#9CA3AF">00:00</text>
                <text x="150" y="125" fontSize="9" fill="#9CA3AF">06:00</text>
                <text x="265" y="125" fontSize="9" fill="#9CA3AF">12:00 (Peak)</text>
                <text x="380" y="125" fontSize="9" fill="#9CA3AF">18:00</text>
                <text x="470" y="125" fontSize="9" fill="#9CA3AF">23:59</text>
              </svg>
            </div>
          </div>
        </div>

        {/* Right Card: System Alerts & Notifications (Origin Style) */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="card-header">
              <h2 className="card-title">
                <Bell size={18} color="var(--action-blue)" />
                System Alerts & Notifications (UML SendAlert)
              </h2>
              <span className="badge badge-blue">{alertsList.length} Events</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {alertsList.map((alt) => (
                <div
                  key={alt.id}
                  style={{
                    padding: '12px 14px',
                    borderRadius: '8px',
                    backgroundColor: alt.bgColor,
                    border: `1px solid ${alt.color}30`,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px'
                  }}
                >
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 2px 4px rgba(0,0,0,0.06)'
                  }}>
                    {alt.type === 'power' && <AlertTriangle size={16} color={alt.color} />}
                    {alt.type === 'temp' && <Thermometer size={16} color={alt.color} />}
                    {alt.type === 'humidity' && <Droplets size={16} color={alt.color} />}
                    {alt.type === 'solar' && <Sun size={16} color={alt.color} />}
                    {alt.type === 'booking' && <CheckCircle2 size={16} color={alt.color} />}
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '2px' }}>
                      <strong style={{ fontSize: '0.86rem', color: '#1F2937' }}>
                        {alt.title}
                      </strong>
                      <span style={{ fontSize: '0.72rem', color: '#6C757D' }}>
                        {alt.time}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.78rem', color: '#4B5563', margin: 0, lineHeight: 1.4 }}>
                      {alt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: '16px', padding: '10px 14px', backgroundColor: '#F8F9FA', borderRadius: '6px', fontSize: '0.75rem', color: '#6C757D', display: 'flex', justifyContent: 'space-between' }}>
            <span>Auto SMS dispatch enabled for registered farmers</span>
            <strong>Status: All Systems Active</strong>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
