import React, { useState } from 'react';
import { 
  Warehouse, 
  Sun, 
  CreditCard, 
  Banknote, 
  QrCode, 
  Check, 
  RotateCcw, 
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import { useStorage } from '../context/StorageContext';
import { VegetableCategories } from '../data/mockData';

export default function StorageBookingPage() {
  const { currentFarmer, coldChambers, bookSlot } = useStorage();

  // 3 selectable chambers aligned with Fig 1.7 museum card style
  const chamberConfigs = [
    {
      id: 'CH-01',
      chamberCode: 'CC-01',
      name: 'CH-01 Leafy Greens',
      category: VegetableCategories.LEAFY_GREENS,
      targetTemp: '3.5°C',
      humidity: '94% RH',
      ratePerKgPerDay: 0.20,
      description: 'Ultra-high humidity chamber tuned for fragile mountain greens, Naga King Chilli, spinach, and herbs.',
      accentColor: '#2E7D32',
      bgLight: '#E8F5E9',
      imageEmoji: '🥬'
    },
    {
      id: 'CH-02',
      chamberCode: 'CC-02',
      name: 'CH-02 Root Vegetables',
      category: VegetableCategories.ROOT_VEGETABLES,
      targetTemp: '11.0°C',
      humidity: '78% RH',
      ratePerKgPerDay: 0.15,
      description: 'Controlled low-moisture environment preserving Lakadong turmeric rhizomes, ginger, and tubers.',
      accentColor: '#D97706',
      bgLight: '#FEF3C7',
      imageEmoji: '🥔'
    },
    {
      id: 'CH-03',
      chamberCode: 'CC-03',
      name: 'CH-03 Fruits & Gourds',
      category: VegetableCategories.FRUITS_AND_GOURDS,
      targetTemp: '8.0°C',
      humidity: '85% RH',
      ratePerKgPerDay: 0.18,
      description: 'Modified atmosphere storage maintaining crispness of Khasi mandarins, squash, and citrus.',
      accentColor: '#007BFF',
      bgLight: '#E7F1FF',
      imageEmoji: '🍊'
    }
  ];

  const [selectedChamberId, setSelectedChamberId] = useState('CH-01');
  const [vegetableName, setVegetableName] = useState('Naga King Chilli (Bhut Jolokia)');
  const [quantityKg, setQuantityKg] = useState('120');
  
  // Date state
  const todayStr = new Date().toISOString().split('T')[0];
  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);
  const nextWeekStr = nextWeek.toISOString().split('T')[0];

  const [harvestDate, setHarvestDate] = useState(todayStr);
  const [retrievalDate, setRetrievalDate] = useState(nextWeekStr);
  const [paymentMethod, setPaymentMethod] = useState('UPI'); // UPI | Cash | Card
  
  // Form submission & Confirmation state
  const [confirmedBatch, setConfirmedBatch] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Selected config
  const activeChamberConfig = chamberConfigs.find(c => c.id === selectedChamberId) || chamberConfigs[0];
  const activeChamberData = coldChambers.find(c => c.ChamberId === activeChamberConfig.chamberCode) || coldChambers[0];

  // Calculate storage days
  const start = new Date(harvestDate);
  const end = new Date(retrievalDate);
  const diffTime = Math.max(1, end.getTime() - start.getTime());
  const storageDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  // Auto-calculated fee
  const qty = parseFloat(quantityKg) || 0;
  const rawFee = qty * activeChamberConfig.ratePerKgPerDay * storageDays;
  // Apply 20% smallholder farmer subsidy if applicable
  const subsidyPercent = currentFarmer?.FarmerType === 'SmallholderFarmer' ? 20 : 30;
  const totalFee = Math.max(10, Math.round(rawFee * (1 - subsidyPercent / 100)));

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!vegetableName.trim()) {
      setErrorMsg('Please enter the vegetable produce name.');
      return;
    }
    if (qty <= 0) {
      setErrorMsg('Please enter a valid quantity in kilograms.');
      return;
    }
    if (qty > activeChamberData.AvailableCapacityKg) {
      setErrorMsg(`Cannot book ${qty} kg. Only ${activeChamberData.AvailableCapacityKg} kg available in ${activeChamberConfig.name}.`);
      return;
    }

    const res = bookSlot({
      farmerId: currentFarmer ? currentFarmer.FarmerId : 101,
      chamberId: activeChamberConfig.chamberCode,
      vegetableName,
      vegetableCategory: activeChamberConfig.category,
      weightKg: qty,
      days: storageDays,
      paymentMethod
    });

    if (res.success) {
      setErrorMsg('');
      setConfirmedBatch({
        ...res.batch,
        chamberDisplayName: activeChamberConfig.name,
        storageDays,
        harvestDate,
        retrievalDate,
        ratePerKg: activeChamberConfig.ratePerKgPerDay,
        farmerName: currentFarmer ? currentFarmer.Name : 'Ramesh Das',
        farmerVillage: currentFarmer ? currentFarmer.Village : 'Jorhat, Assam'
      });
    } else {
      setErrorMsg(res.message);
    }
  };

  const handleReset = () => {
    setConfirmedBatch(null);
    setVegetableName('Naga King Chilli (Bhut Jolokia)');
    setQuantityKg('120');
    setErrorMsg('');
  };

  return (
    <PageContainer
      title="Book Cold Storage Slot"
      subtitle="Interactive produce booking with climate matching & digital receipt issuance (Ref: Fig 1.7–1.9)"
      actions={
        <div className="badge badge-green" style={{ padding: '8px 14px' }}>
          <Sun size={14} color="#D97706" />
          <span>Solar Microgrid Verified</span>
        </div>
      }
    >
      {/* If batch is confirmed, display Fig 1.8-1.9 style receipt */}
      {confirmedBatch ? (
        <div style={{ maxWidth: '580px', margin: '16px auto' }}>
          {/* Top Receipt Card Header modeled on Report Fig 1.8 & 1.9 */}
          <div style={{
            backgroundColor: '#2C2C2C',
            color: '#FFFFFF',
            padding: '16px 20px',
            borderTopLeftRadius: '10px',
            borderTopRightRadius: '10px',
            textAlign: 'center',
            fontWeight: 700,
            fontSize: '1.15rem',
            letterSpacing: '0.4px'
          }}>
            Smart Mini Cold Storage Receipt
          </div>

          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E0E0E0',
            borderTop: 'none',
            borderBottomLeftRadius: '10px',
            borderBottomRightRadius: '10px',
            padding: '28px 24px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)'
          }}>
            {/* Robot/Smart Storage Icon from Report Screenshot */}
            <div style={{ textAlign: 'center', marginBottom: '16px' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: '#E8F5E9',
                color: '#2E7D32',
                fontSize: '1.8rem',
                border: '2px solid #C8E6C9'
              }}>
                🤖
              </div>
              <div style={{ fontSize: '0.85rem', color: '#495057', marginTop: '8px' }}>
                Welcome to Solar-Powered Smart Mini Cold Storage System!
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#2C2C2C', marginTop: '2px' }}>
                You have allocated <strong>{confirmedBatch.chamberDisplayName}</strong>
              </div>
            </div>

            {/* Inner Details Box (Matching Report Fig 1.8 & 1.9 layout) */}
            <div style={{
              backgroundColor: '#F8F9FA',
              border: '1px solid #E0E0E0',
              borderRadius: '8px',
              padding: '18px 20px',
              marginBottom: '20px',
              fontSize: '0.9rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: '#6C757D' }}>Ticket / Batch ID:</span>
                <strong style={{ color: '#2C2C2C', letterSpacing: '0.5px' }}>{confirmedBatch.BatchId}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: '#6C757D' }}>Ticket Holder / Farmer:</span>
                <strong style={{ color: '#2C2C2C' }}>{confirmedBatch.farmerName}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: '#6C757D' }}>Vegetable Produce:</span>
                <strong style={{ color: '#2E7D32' }}>{confirmedBatch.VegetableName}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: '#6C757D' }}>Weight Stored:</span>
                <strong style={{ color: '#2C2C2C' }}>{confirmedBatch.WeightKg} kg</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: '#6C757D' }}>Storage Duration:</span>
                <span>{confirmedBatch.storageDays} days ({new Date(confirmedBatch.harvestDate).toLocaleDateString()} – {new Date(confirmedBatch.retrievalDate).toLocaleDateString()})</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: '#6C757D' }}>Payment Method:</span>
                <strong style={{ color: '#2C2C2C' }}>{confirmedBatch.PaymentMethod}</strong>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingTop: '12px',
                marginTop: '12px',
                borderTop: '1px dashed #CED4DA',
                alignItems: 'baseline'
              }}>
                <span style={{ fontWeight: 700, fontSize: '1rem', color: '#2C2C2C' }}>Total Amount Paid:</span>
                <strong style={{ fontSize: '1.35rem', color: '#2E7D32' }}>₹{confirmedBatch.StorageFee}</strong>
              </div>
            </div>

            {/* Solar Power Verified Badge (State Diagram & Sequence Diagram requirement) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '10px 14px',
              backgroundColor: '#FEF3C7',
              borderRadius: '6px',
              border: '1px solid #FDE68A',
              marginBottom: '22px',
              fontSize: '0.82rem',
              color: '#92400E',
              fontWeight: 600
            }}>
              <Sun size={16} color="#D97706" />
              <span>Solar Power Verified: Off-grid cooling cycle active at {activeChamberConfig.targetTemp}</span>
            </div>

            {/* Restart button as specified in Fig 1.8-1.9 ("Restart" button allows user to book tickets again) */}
            <button
              type="button"
              className="btn btn-primary-green"
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '0.98rem',
                fontWeight: 600,
                borderRadius: '6px'
              }}
              onClick={handleReset}
            >
              <RotateCcw size={16} />
              <span>Book Another Slot (Restart)</span>
            </button>
          </div>
        </div>
      ) : (
        /* Booking Flow: Top 3 Side-by-Side Chamber Cards + Form */
        <div>
          {errorMsg && (
            <div style={{
              marginBottom: '20px',
              padding: '12px 16px',
              backgroundColor: '#F8D7DA',
              border: '1px solid #F5C6CB',
              borderRadius: '6px',
              color: '#721C24',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.88rem'
            }}>
              <AlertCircle size={18} />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Top Section: 3 Side-by-Side Selectable Cold Chamber Cards (Fig 1.7 Style) */}
          <div style={{ marginBottom: '28px' }}>
            <div style={{ marginBottom: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#2C2C2C' }}>
                Select Cold Chamber Category
              </h2>
              <span style={{ fontSize: '0.8rem', color: '#6C757D' }}>
                Inspired by Reference Report Fig 1.7 Options
              </span>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '18px'
            }}>
              {chamberConfigs.map((chamber) => {
                const isSelected = selectedChamberId === chamber.id;
                const liveData = coldChambers.find(c => c.ChamberId === chamber.chamberCode) || {};
                const availableKg = liveData.AvailableCapacityKg ?? 420;

                return (
                  <div
                    key={chamber.id}
                    onClick={() => setSelectedChamberId(chamber.id)}
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: isSelected ? `2px solid ${chamber.accentColor}` : '1px solid #E0E0E0',
                      borderRadius: '10px',
                      padding: '20px',
                      cursor: 'pointer',
                      boxShadow: isSelected ? '0 4px 14px rgba(0, 0, 0, 0.1)' : '0 2px 6px rgba(0, 0, 0, 0.04)',
                      transition: 'all 0.2s ease',
                      position: 'relative',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}
                  >
                    {/* Selected Checkmark Badge */}
                    {isSelected && (
                      <div style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        backgroundColor: chamber.accentColor,
                        color: '#FFFFFF',
                        borderRadius: '50%',
                        width: '24px',
                        height: '24px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.15)'
                      }}>
                        <Check size={14} />
                      </div>
                    )}

                    <div>
                      {/* Visual Header */}
                      <div style={{
                        height: '75px',
                        backgroundColor: chamber.bgLight,
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2.5rem',
                        marginBottom: '14px',
                        border: '1px solid rgba(0,0,0,0.05)'
                      }}>
                        {chamber.imageEmoji}
                      </div>

                      {/* Title & Price */}
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#2C2C2C', marginBottom: '4px' }}>
                        {chamber.name}
                      </h3>
                      <div style={{ fontSize: '0.9rem', color: chamber.accentColor, fontWeight: 700, marginBottom: '8px' }}>
                        Rate: ₹{chamber.ratePerKgPerDay} / kg / day
                      </div>

                      {/* Description */}
                      <p style={{ fontSize: '0.82rem', color: '#495057', lineHeight: 1.45, marginBottom: '14px' }}>
                        {chamber.description}
                      </p>
                    </div>

                    {/* Climate Specs Footnote */}
                    <div style={{
                      paddingTop: '12px',
                      borderTop: '1px solid #F1F3F5',
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.78rem',
                      color: '#6C757D'
                    }}>
                      <span>Target: <strong>{chamber.targetTemp}</strong></span>
                      <span>Available: <strong style={{ color: '#2C2C2C' }}>{availableKg} kg</strong></span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Middle Section: Simple Book Cold Storage Form */}
          <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="card-header">
              <h2 className="card-title">
                <Warehouse size={18} color="var(--agri-green)" />
                Book Cold Storage Form ({activeChamberConfig.name})
              </h2>
              <span className="badge badge-green">
                Available: {activeChamberData.AvailableCapacityKg} kg
              </span>
            </div>

            <form onSubmit={handleBookingSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                    Vegetable Name
                  </label>
                  <input
                    type="text"
                    value={vegetableName}
                    onChange={(e) => setVegetableName(e.target.value)}
                    placeholder="e.g. Naga King Chilli, Cabbage, Ginger"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '6px',
                      border: '1px solid #D1D5DB',
                      fontSize: '0.88rem'
                    }}
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                    Quantity to Store (kg)
                  </label>
                  <input
                    type="number"
                    min="5"
                    max={activeChamberData.AvailableCapacityKg}
                    value={quantityKg}
                    onChange={(e) => setQuantityKg(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '6px',
                      border: '1px solid #D1D5DB',
                      fontSize: '0.88rem'
                    }}
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                    Harvest Date
                  </label>
                  <input
                    type="date"
                    value={harvestDate}
                    onChange={(e) => setHarvestDate(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '6px',
                      border: '1px solid #D1D5DB',
                      fontSize: '0.88rem'
                    }}
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                    Expected Retrieval Date
                  </label>
                  <input
                    type="date"
                    value={retrievalDate}
                    min={harvestDate}
                    onChange={(e) => setRetrievalDate(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '6px',
                      border: '1px solid #D1D5DB',
                      fontSize: '0.88rem'
                    }}
                    required
                  />
                </div>
              </div>

              {/* Payment Method Selection */}
              <div style={{ marginBottom: '22px' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: '8px' }}>
                  Payment Method
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                  {[
                    { id: 'UPI', label: 'UPI (GPay / BHIM)', icon: QrCode },
                    { id: 'Cash', label: 'Cash at Depot', icon: Banknote },
                    { id: 'Card', label: 'RuPay / Card', icon: CreditCard }
                  ].map((pm) => {
                    const Icon = pm.icon;
                    const isPicked = paymentMethod === pm.id;
                    return (
                      <div
                        key={pm.id}
                        onClick={() => setPaymentMethod(pm.id)}
                        style={{
                          border: isPicked ? '2px solid #2E7D32' : '1px solid #D1D5DB',
                          backgroundColor: isPicked ? '#E8F5E9' : '#FFFFFF',
                          borderRadius: '8px',
                          padding: '12px 10px',
                          cursor: 'pointer',
                          textAlign: 'center',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '6px', color: isPicked ? '#2E7D32' : '#6B7280' }}>
                          <Icon size={20} />
                        </div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 600, color: isPicked ? '#1B5E20' : '#374151' }}>
                          {pm.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Fee Calculation Summary Box */}
              <div style={{
                backgroundColor: '#F8F9FA',
                borderRadius: '8px',
                border: '1px solid #E0E0E0',
                padding: '16px 20px',
                marginBottom: '24px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '0.88rem', color: '#495057' }}>
                    Calculation: {qty} kg × ₹{activeChamberConfig.ratePerKgPerDay}/day × {storageDays} days
                  </span>
                  <span style={{ fontSize: '0.88rem', color: '#6C757D', textDecoration: 'line-through' }}>
                    ₹{Math.round(rawFee)}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '0.82rem', color: '#2E7D32', fontWeight: 600 }}>
                    NER Smallholder Subsidy Applied ({subsidyPercent}% off)
                  </span>
                  <span style={{ fontSize: '0.82rem', color: '#2E7D32', fontWeight: 600 }}>
                    -₹{Math.round(rawFee - totalFee)}
                  </span>
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  paddingTop: '8px',
                  borderTop: '1px solid #E9ECEF'
                }}>
                  <strong style={{ fontSize: '1rem', color: '#2C2C2C' }}>Total Storage Fee:</strong>
                  <strong style={{ fontSize: '1.4rem', color: '#2E7D32' }}>₹{totalFee}</strong>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn btn-primary-green"
                style={{
                  width: '100%',
                  padding: '12px',
                  fontSize: '1rem',
                  fontWeight: 600,
                  borderRadius: '6px'
                }}
              >
                <CheckCircle size={18} />
                <span>Confirm & Generate Receipt</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </PageContainer>
  );
}
