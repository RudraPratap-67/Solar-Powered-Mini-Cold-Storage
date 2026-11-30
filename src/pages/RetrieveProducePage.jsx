import React, { useState } from 'react';
import { 
  PackageCheck, 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  DollarSign, 
  FileText, 
  RotateCcw,
  Boxes
} from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import { useStorage } from '../context/StorageContext';
import { BatchStatuses } from '../data/mockData';

export default function RetrieveProducePage() {
  const { storageBatches, releaseBatch } = useStorage();

  const [batchIdInput, setBatchIdInput] = useState('');
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [paymentOption, setPaymentOption] = useState('Cash');
  const [step, setStep] = useState(1); // 1: VerifyBatchID, 2: PaymentProcessing, 3: BatchReleased
  const [msg, setMsg] = useState({ text: '', type: '' });
  const [releasedData, setReleasedData] = useState(null);

  const storedBatches = storageBatches.filter(b => b.Status === BatchStatuses.BATCH_STORED);

  const handleVerify = (e) => {
    e.preventDefault();
    const query = batchIdInput.trim();
    if (!query) {
      setMsg({ text: 'Please enter a valid Batch ID.', type: 'error' });
      return;
    }
    const found = storageBatches.find(b => b.BatchId.toLowerCase() === query.toLowerCase());
    if (!found) {
      setMsg({ text: `Batch "${query}" not found in system registry.`, type: 'error' });
      return;
    }
    if (found.Status === BatchStatuses.BATCH_RELEASED) {
      setMsg({ text: `Batch "${query}" has already been released!`, type: 'error' });
      return;
    }
    setSelectedBatch(found);
    setMsg({ text: '', type: '' });
    setStep(2); // Move to PaymentProcessing
  };

  const handleProcessPayment = () => {
    if (!selectedBatch) return;
    const res = releaseBatch(selectedBatch.BatchId, paymentOption);
    if (res.success) {
      setReleasedData(res.batch);
      setStep(3); // BatchReleased
    } else {
      setMsg({ text: res.message, type: 'error' });
    }
  };

  const handleReset = () => {
    setStep(1);
    setBatchIdInput('');
    setSelectedBatch(null);
    setReleasedData(null);
    setMsg({ text: '', type: '' });
  };

  return (
    <PageContainer
      title="Produce Retrieval & Dispatch"
      subtitle="Strict implementation of UML State Diagram: SolarColdStorageSystem.ProduceRetrieval"
      actions={
        <div className="badge badge-blue" style={{ padding: '8px 14px' }}>
          <span>Active In-Storage Batches: {storedBatches.length}</span>
        </div>
      }
    >
      {/* State Machine Step Tracker */}
      <div className="card" style={{ marginBottom: '24px', padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-around', position: 'relative' }}>
          {[
            { num: 1, label: 'Verify Batch ID', state: 'VerifyBatchID' },
            { num: 2, label: 'Payment Processing', state: 'PaymentProcessing' },
            { num: 3, label: 'Batch Released & Receipt', state: 'BatchReleased' }
          ].map((s) => (
            <div key={s.num} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div 
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: step >= s.num ? 'var(--action-blue)' : '#E9ECEF',
                  color: step >= s.num ? '#FFFFFF' : '#6C757D',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  marginBottom: '4px'
                }}
              >
                {s.num}
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: step === s.num ? 700 : 500, color: step === s.num ? 'var(--text-main)' : 'var(--text-muted)' }}>
                {s.label}
              </span>
              <span style={{ fontSize: '0.7rem', color: '#9CA3AF' }}>({s.state})</span>
            </div>
          ))}
        </div>
      </div>

      {msg.text && (
        <div style={{ marginBottom: '20px', padding: '12px 16px', background: msg.type === 'error' ? 'var(--danger-light)' : 'var(--agri-green-light)', border: '1px solid #CED4DA', borderRadius: '6px', color: msg.type === 'error' ? 'var(--danger-red)' : 'var(--agri-green)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <AlertCircle size={18} />
          <span>{msg.text}</span>
        </div>
      )}

      {/* Step 1: Verify Batch ID */}
      {step === 1 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">
                <Search size={18} color="var(--action-blue)" />
                Verify Stored Batch ID
              </h3>
            </div>
            <form onSubmit={handleVerify}>
              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                  Enter Batch Identification Code:
                </label>
                <input
                  type="text"
                  placeholder="e.g. BAT-2026-001"
                  value={batchIdInput}
                  onChange={(e) => setBatchIdInput(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
                  required
                />
              </div>

              <button type="submit" className="btn btn-blue" style={{ width: '100%' }}>
                <Search size={16} />
                <span>Verify & Check Outstanding Fee</span>
              </button>
            </form>
          </div>

          {/* Quick Click from available batches */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">
                <Boxes size={18} color="var(--text-muted)" />
                Quick Select Stored Batch
              </h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '220px', overflowY: 'auto' }}>
              {storedBatches.length === 0 ? (
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No stored batches available for retrieval.</div>
              ) : (
                storedBatches.map(b => (
                  <div
                    key={b.BatchId}
                    onClick={() => {
                      setBatchIdInput(b.BatchId);
                      setSelectedBatch(b);
                      setStep(2);
                    }}
                    style={{
                      padding: '10px 12px',
                      background: '#F8F9FA',
                      borderRadius: '6px',
                      border: '1px solid var(--card-border)',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: '0.88rem' }}>{b.BatchId}</strong>: {b.VegetableName}
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{b.FarmerName} • {b.WeightKg} kg</div>
                    </div>
                    <span className="badge badge-blue">Select</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Payment Processing (State: PaymentProcessing) */}
      {step === 2 && selectedBatch && (
        <div className="card" style={{ maxWidth: '580px', margin: '0 auto' }}>
          <div className="card-header">
            <h3 className="card-title">
              <DollarSign size={18} color="var(--action-blue)" />
              Payment Processing for Release (State: PaymentProcessing)
            </h3>
            <span className="badge badge-amber">Batch Verified</span>
          </div>

          <div style={{ padding: '12px', background: '#F8F9FA', borderRadius: '6px', marginBottom: '18px', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Batch ID:</span>
              <strong>{selectedBatch.BatchId}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Farmer:</span>
              <span>{selectedBatch.FarmerName} (ID {selectedBatch.FarmerId})</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Vegetable:</span>
              <span>{selectedBatch.VegetableName} ({selectedBatch.WeightKg} kg)</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Chamber Freed:</span>
              <span>{selectedBatch.ChamberId}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', paddingTop: '8px', borderTop: '1px solid #E0E0E0' }}>
              <strong>Total Storage Fee Due:</strong>
              <strong style={{ fontSize: '1.15rem', color: 'var(--agri-green)' }}>₹{selectedBatch.StorageFee}</strong>
            </div>
          </div>

          <div style={{ marginBottom: '18px' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
              Select Retrieval Payment Method:
            </label>
            <select
              value={paymentOption}
              onChange={(e) => setPaymentOption(e.target.value)}
              style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
            >
              <option value="Cash">Cash Settlement at Aggregation Counter</option>
              <option value="UPI">UPI Digital Transfer (Instant Confirmation)</option>
              <option value="Card">RuPay / Kisan Credit Card</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>
              Back
            </button>
            <button type="button" className="btn btn-primary-green" style={{ flex: 1 }} onClick={handleProcessPayment}>
              Confirm Payment & Release Produce
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Produce Released & Retrieval Receipt */}
      {step === 3 && releasedData && (
        <div className="card" style={{ maxWidth: '580px', margin: '0 auto', border: '2px solid var(--action-blue)' }}>
          <div className="card-header" style={{ background: '#F8F9FA', margin: '-20px -20px 20px -20px', padding: '16px 20px', borderTopLeftRadius: '8px', borderTopRightRadius: '8px' }}>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Produce Retrieval Receipt
              </div>
              <h3 className="card-title">
                <FileText size={18} color="var(--action-blue)" />
                Produce Released Successfully (State: BatchReleased)
              </h3>
            </div>
            <span className="badge badge-green">Paid & Released</span>
          </div>

          <div style={{ padding: '10px 0', borderBottom: '1px dashed #E0E0E0', marginBottom: '16px', fontSize: '0.88rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Batch ID:</span>
              <strong>{releasedData.BatchId}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Farmer:</span>
              <strong>{releasedData.FarmerName}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Produce Released:</span>
              <span>{releasedData.WeightKg} kg of {releasedData.VegetableName}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Payment Mode:</span>
              <span>{releasedData.PaymentMethod}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Released From:</span>
              <span>{releasedData.ChamberId}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #F1F3F5' }}>
              <strong>Amount Paid:</strong>
              <strong style={{ fontSize: '1.2rem', color: 'var(--agri-green)' }}>₹{releasedData.StorageFee}</strong>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginBottom: '16px', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            Capacity in {releasedData.ChamberId} restored. Logged to AnalyticsLoggingRetrieval.
          </div>

          <button 
            type="button" 
            className="btn btn-blue" 
            style={{ width: '100%', padding: '10px' }}
            onClick={handleReset}
          >
            <RotateCcw size={16} />
            <span>Process Another Produce Retrieval</span>
          </button>
        </div>
      )}
    </PageContainer>
  );
}
