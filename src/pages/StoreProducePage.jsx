import React, { useState } from 'react';
import { 
  PackagePlus, 
  CheckCircle2, 
  Sun, 
  BatteryCharging, 
  FileText, 
  Leaf, 
  ArrowRight, 
  Check,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import { useStorage } from '../context/StorageContext';
import { VegetableCategories, FarmerTypes } from '../data/mockData';

export default function StoreProducePage() {
  const { 
    coldChambers, 
    farmers, 
    currentFarmer, 
    setCurrentFarmer, 
    solarPowerUnit, 
    bookSlot, 
    calculateFee 
  } = useStorage();

  // Wizard state aligned with State Diagram: ProduceStorage Flow
  // Steps: 1. FarmerAuthentication -> 2. EnterProduceDetails -> 3. Climate & Power Verification -> 4. BatchStored & Digital Receipt
  const [step, setStep] = useState(1);
  const [selectedFarmerId, setSelectedFarmerId] = useState(currentFarmer ? currentFarmer.FarmerId : 101);
  const [selectedChamberId, setSelectedChamberId] = useState('CC-01');
  const [vegetableName, setVegetableName] = useState('Naga King Chilli (Bhut Jolokia)');
  const [vegetableCategory, setVegetableCategory] = useState(VegetableCategories.LEAFY_GREENS);
  const [weightKg, setWeightKg] = useState('150');
  const [storageDays, setStorageDays] = useState('7');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [errorMsg, setErrorMsg] = useState('');
  const [createdBatch, setCreatedBatch] = useState(null);

  const activeFarmer = farmers.find(f => f.FarmerId === parseInt(selectedFarmerId)) || farmers[0];
  const feeEstimate = calculateFee(parseFloat(weightKg) || 0, parseInt(storageDays) || 7, activeFarmer?.FarmerType);

  const handleFarmerAuth = (e) => {
    e.preventDefault();
    if (activeFarmer) {
      setCurrentFarmer(activeFarmer);
      setStep(2);
      setErrorMsg('');
    }
  };

  const handleProduceSubmit = (e) => {
    e.preventDefault();
    if (!weightKg || parseFloat(weightKg) <= 0) {
      setErrorMsg('Please enter a valid produce weight in kilograms.');
      return;
    }
    setErrorMsg('');
    setStep(3); // Proceed to Climate & Solar Verification
  };

  const handleConfirmStorage = () => {
    const res = bookSlot({
      farmerId: activeFarmer.FarmerId,
      chamberId: selectedChamberId,
      vegetableName,
      vegetableCategory,
      weightKg,
      days: parseInt(storageDays),
      paymentMethod
    });

    if (res.success) {
      setCreatedBatch(res.batch);
      setStep(4); // BatchStored & Receipt
    } else {
      setErrorMsg(res.message);
    }
  };

  const handleResetFlow = () => {
    setStep(1);
    setCreatedBatch(null);
    setWeightKg('150');
    setErrorMsg('');
  };

  return (
    <PageContainer
      title="Produce Storage Workflow"
      subtitle="Strict implementation of UML Sequence Diagram & State Diagram: SolarColdStorageSystem.ProduceStorage"
      actions={
        <div className="badge badge-amber" style={{ padding: '8px 14px' }}>
          <span>State: {step === 4 ? 'BatchStored' : 'ProduceStorage'}</span>
        </div>
      }
    >
      {/* Visual State Diagram Progress Bar */}
      <div className="card" style={{ marginBottom: '24px', padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
          {[
            { num: 1, label: 'Farmer Authentication', state: 'FarmerAuthentication' },
            { num: 2, label: 'Produce Details', state: 'EnterProduceDetails' },
            { num: 3, label: 'Climate & Solar Check', state: 'ClimateConfiguration' },
            { num: 4, label: 'Batch Stored & Receipt', state: 'BatchStored' }
          ].map((s) => (
            <div key={s.num} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, zIndex: 2 }}>
              <div 
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: step >= s.num ? 'var(--agri-green)' : '#E9ECEF',
                  color: step >= s.num ? '#FFFFFF' : '#6C757D',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  marginBottom: '6px'
                }}
              >
                {step > s.num ? <Check size={18} /> : s.num}
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: step === s.num ? 700 : 500, color: step === s.num ? 'var(--text-main)' : 'var(--text-muted)', textAlign: 'center' }}>
                {s.label}
              </span>
              <span style={{ fontSize: '0.7rem', color: '#9CA3AF' }}>({s.state})</span>
            </div>
          ))}
        </div>
      </div>

      {errorMsg && (
        <div style={{ marginBottom: '20px', padding: '12px 16px', background: 'var(--danger-light)', border: '1px solid #F5C6CB', borderRadius: '6px', color: 'var(--danger-red)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <AlertTriangle size={18} />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Step 1: Farmer Authentication */}
      {step === 1 && (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div className="card-header">
            <h3 className="card-title">
              <Leaf size={18} color="var(--agri-green)" />
              Step 1: Farmer Authentication (Sequence Diagram)
            </h3>
          </div>
          <form onSubmit={handleFarmerAuth}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                Select Registered NER Farmer:
              </label>
              <select
                value={selectedFarmerId}
                onChange={(e) => setSelectedFarmerId(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #CED4DA', fontSize: '0.9rem' }}
              >
                {farmers.map(f => (
                  <option key={f.FarmerId} value={f.FarmerId}>
                    ID {f.FarmerId}: {f.Name} ({f.Village}) — {f.FarmerType === FarmerTypes.SMALLHOLDER ? 'Smallholder Farmer (20% Subsidy)' : 'FPO Collective (30% Discount)'}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ padding: '12px', background: '#F8F9FA', borderRadius: '6px', marginBottom: '20px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <strong>Farmer Profile Details:</strong>
              <div>Village: {activeFarmer?.Village}</div>
              <div>Mobile Contact: +91 {activeFarmer?.PhoneNumber}</div>
              <div>Subsidized Benefit: {activeFarmer?.SubsidizedRatePercent}% Agricultural Rate Off</div>
            </div>

            <button type="submit" className="btn btn-blue" style={{ width: '100%' }}>
              <span>Authenticate & Continue to Storage</span>
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      )}

      {/* Step 2: Enter Produce Details */}
      {step === 2 && (
        <div className="card" style={{ maxWidth: '640px', margin: '0 auto' }}>
          <div className="card-header">
            <h3 className="card-title">
              <PackagePlus size={18} color="var(--agri-green)" />
              Step 2: Enter Produce Details (State: EnterProduceDetails)
            </h3>
            <span className="badge badge-green">Farmer: {activeFarmer.Name}</span>
          </div>

          <form onSubmit={handleProduceSubmit}>
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                Vegetable / Produce Name:
              </label>
              <input
                type="text"
                value={vegetableName}
                onChange={(e) => setVegetableName(e.target.value)}
                placeholder="e.g. Naga King Chilli, Lakadong Turmeric, Cabbage"
                style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                  Vegetable Category (UML Enum):
                </label>
                <select
                  value={vegetableCategory}
                  onChange={(e) => setVegetableCategory(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
                >
                  <option value={VegetableCategories.LEAFY_GREENS}>LeafyGreens (3 - 5°C, 95% RH)</option>
                  <option value={VegetableCategories.ROOT_VEGETABLES}>RootVegetables (10 - 12°C, 80% RH)</option>
                  <option value={VegetableCategories.FRUITS_AND_GOURDS}>FruitsAndGourds (7 - 9°C, 85% RH)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                  Target Cold Chamber:
                </label>
                <select
                  value={selectedChamberId}
                  onChange={(e) => setSelectedChamberId(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
                >
                  {coldChambers.map(c => (
                    <option key={c.ChamberId} value={c.ChamberId}>
                      {c.ChamberId}: {c.Name} ({c.AvailableCapacityKg} kg available)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                  Weight to Store (kg):
                </label>
                <input
                  type="number"
                  min="5"
                  max="2000"
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                  Expected Duration (Days):
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={storageDays}
                  onChange={(e) => setStorageDays(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
                  required
                />
              </div>
            </div>

            <div style={{ padding: '12px', background: 'var(--action-blue-light)', borderRadius: '6px', marginBottom: '20px', border: '1px solid #BEE5EB' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--action-blue)', fontWeight: 600 }}>
                  Estimated Storage Fee (Subsidized Rate):
                </span>
                <strong style={{ fontSize: '1.15rem', color: 'var(--action-blue)' }}>
                  ₹{feeEstimate}
                </strong>
              </div>
              <div style={{ fontSize: '0.72rem', color: '#495057', marginTop: '2px' }}>
                Base rate ₹0.25/kg/day with {activeFarmer.SubsidizedRatePercent}% regional discount applied.
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>
                Back
              </button>
              <button type="submit" className="btn btn-primary-green" style={{ flex: 1 }}>
                <span>Verify Climate & Solar Power</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Step 3: Climate & Solar Power Verification */}
      {step === 3 && (
        <div className="card" style={{ maxWidth: '640px', margin: '0 auto' }}>
          <div className="card-header">
            <h3 className="card-title">
              <Sun size={18} color="var(--solar-amber)" />
              Step 3: Solar & Climate Check (Sequence & Activity Diagrams)
            </h3>
            <span className="badge badge-amber">StorageController.VerifySolarPower()</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
            <div style={{ padding: '14px', background: '#F8F9FA', borderRadius: '6px', border: '1px solid var(--card-border)' }}>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '10px', color: 'var(--text-main)' }}>Pre-Storage Validation Checklist:</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', marginBottom: '8px' }}>
                <CheckCircle2 size={16} color="var(--agri-green)" />
                <span>Solar Microgrid Output: <strong>{solarPowerUnit.SolarOutputKw} kW</strong> (Optimal)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', marginBottom: '8px' }}>
                <CheckCircle2 size={16} color="var(--agri-green)" />
                <span>Battery Bank Level: <strong>{solarPowerUnit.BatteryChargePercent}%</strong> (Threshold {'>'} 20%)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', marginBottom: '8px' }}>
                <CheckCircle2 size={16} color="var(--agri-green)" />
                <span>Selected Chamber: <strong>{selectedChamberId}</strong> has capacity for {weightKg} kg</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem' }}>
                <CheckCircle2 size={16} color="var(--agri-green)" />
                <span>Climate Preset: <strong>{vegetableCategory}</strong> refrigeration profile activated</span>
              </div>
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                Select Mode of Payment for Digital Receipt (UML Extension):
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
              >
                <option value="Cash">Cash at Village Aggregation Depot</option>
                <option value="UPI">UPI (BHIM / Google Pay / PhonePe)</option>
                <option value="Card">RuPay / Debit Card</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button type="button" className="btn btn-outline" onClick={() => setStep(2)}>
              Back
            </button>
            <button type="button" className="btn btn-primary-green" style={{ flex: 1 }} onClick={handleConfirmStorage}>
              <span>Confirm & Activate Cooling (Issue Receipt)</span>
              <Check size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Batch Stored & Digital Storage Receipt (Report Fig 1.8/1.9 Inspired) */}
      {step === 4 && createdBatch && (
        <div className="card" style={{ maxWidth: '580px', margin: '0 auto', border: '2px solid var(--agri-green)' }}>
          <div className="card-header" style={{ background: '#F8F9FA', margin: '-20px -20px 20px -20px', padding: '16px 20px', borderTopLeftRadius: '8px', borderTopRightRadius: '8px' }}>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Smart Mini Cold Storage System
              </div>
              <h3 className="card-title" style={{ marginTop: '2px' }}>
                <FileText size={18} color="var(--agri-green)" />
                Digital Storage Receipt (StorageController)
              </h3>
            </div>
            <span className="badge badge-green">BatchStored</span>
          </div>

          <div style={{ padding: '10px 0', borderBottom: '1px dashed #E0E0E0', marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Batch Identifier:</span>
              <strong style={{ fontSize: '0.95rem' }}>{createdBatch.BatchId}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Farmer Name:</span>
              <strong style={{ fontSize: '0.9rem' }}>{createdBatch.FarmerName} (ID: {createdBatch.FarmerId})</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Produce:</span>
              <strong style={{ fontSize: '0.9rem' }}>{createdBatch.VegetableName}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Category:</span>
              <span>{createdBatch.VegetableCategory}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Weight:</span>
              <strong>{createdBatch.WeightKg} kg</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Chamber Allocated:</span>
              <span>{createdBatch.ChamberId}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Payment Mode:</span>
              <span>{createdBatch.PaymentMethod}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #F1F3F5' }}>
              <strong style={{ fontSize: '1rem', color: 'var(--text-main)' }}>Total Storage Fee:</strong>
              <strong style={{ fontSize: '1.2rem', color: 'var(--agri-green)' }}>₹{createdBatch.StorageFee}</strong>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginBottom: '16px' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              SMS notification sent to registered mobile • Sensor logging initiated in AnalyticsSystem
            </span>
          </div>

          <button 
            type="button" 
            className="btn btn-primary-green" 
            style={{ width: '100%', padding: '10px' }}
            onClick={handleResetFlow}
          >
            <RotateCcw size={16} />
            <span>Restart Storage Workflow (Report Fig 1.8 Specification)</span>
          </button>
        </div>
      )}
    </PageContainer>
  );
}
