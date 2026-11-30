import React, { useState } from 'react';
import { 
  PackageCheck, 
  Search, 
  CheckCircle2 
} from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import { useStorage } from '../context/StorageContext';
import { BatchStatuses } from '../data/mockData';

export default function InventoryPage() {
  const { storageBatches, releaseBatch } = useStorage();

  const [activeFilter, setActiveFilter] = useState('ALL'); // 'ALL' | 'BatchStored' | 'BatchReleased'
  const [searchQuery, setSearchQuery] = useState('');
  const [retrievalNotice, setRetrievalNotice] = useState(null);

  const totalCount = storageBatches.length;
  const storedCount = storageBatches.filter(b => b.Status === BatchStatuses.BATCH_STORED).length;
  const releasedCount = storageBatches.filter(b => b.Status === BatchStatuses.BATCH_RELEASED).length;

  const filteredBatches = storageBatches.filter((batch) => {
    const matchesFilter = activeFilter === 'ALL' || batch.Status === activeFilter;
    const matchesSearch = 
      batch.BatchId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      batch.VegetableName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      batch.ChamberId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (batch.FarmerName && batch.FarmerName.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const handleRetrieveProduce = (batchId, vegName, weight) => {
    const res = releaseBatch(batchId, 'Cash');
    if (res.success) {
      setRetrievalNotice({
        batchId,
        message: `Produce Batch ${batchId} (${weight} kg of ${vegName}) successfully retrieved! Status updated to BatchReleased.`
      });
      setTimeout(() => setRetrievalNotice(null), 6000);
    }
  };

  return (
    <PageContainer
      title="Cold Storage Batch Inventory"
      subtitle="Complete produce batch tracking, capacity logging & live dispatch retrieval"
      actions={
        <div style={{ display: 'flex', gap: '8px' }}>
          <span className="badge badge-green" style={{ padding: '6px 12px' }}>
            In-Storage: {storedCount} Batches
          </span>
          <span className="badge badge-gray" style={{ padding: '6px 12px' }}>
            Released: {releasedCount} Batches
          </span>
        </div>
      }
    >
      {/* Live Retrieval Notice Banner for Before/After capture */}
      {retrievalNotice && (
        <div style={{
          marginBottom: '20px',
          padding: '12px 18px',
          backgroundColor: '#D4EDDA',
          border: '1px solid #C3E6CB',
          borderRadius: '8px',
          color: '#155724',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
        }}>
          <CheckCircle2 size={20} color="#28A745" />
          <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>
            {retrievalNotice.message}
          </div>
        </div>
      )}

      {/* Filter Pills & Search Bar */}
      <div className="card" style={{ marginBottom: '22px', padding: '16px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '14px'
        }}>
          {/* Filter Pills */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#6C757D', marginRight: '4px' }}>
              Filter by Status:
            </span>

            <button
              type="button"
              onClick={() => setActiveFilter('ALL')}
              style={{
                padding: '6px 14px',
                borderRadius: '20px',
                fontSize: '0.82rem',
                fontWeight: 600,
                border: activeFilter === 'ALL' ? '1px solid #007BFF' : '1px solid #CED4DA',
                backgroundColor: activeFilter === 'ALL' ? '#E7F1FF' : '#FFFFFF',
                color: activeFilter === 'ALL' ? '#007BFF' : '#495057',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <span>All</span>
              <span style={{
                backgroundColor: activeFilter === 'ALL' ? '#007BFF' : '#E9ECEF',
                color: activeFilter === 'ALL' ? '#FFFFFF' : '#495057',
                borderRadius: '10px',
                padding: '1px 6px',
                fontSize: '0.72rem'
              }}>
                {totalCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter(BatchStatuses.BATCH_STORED)}
              style={{
                padding: '6px 14px',
                borderRadius: '20px',
                fontSize: '0.82rem',
                fontWeight: 600,
                border: activeFilter === BatchStatuses.BATCH_STORED ? '1px solid #28A745' : '1px solid #CED4DA',
                backgroundColor: activeFilter === BatchStatuses.BATCH_STORED ? '#D4EDDA' : '#FFFFFF',
                color: activeFilter === BatchStatuses.BATCH_STORED ? '#155724' : '#495057',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <span>BatchStored</span>
              <span style={{
                backgroundColor: activeFilter === BatchStatuses.BATCH_STORED ? '#28A745' : '#E9ECEF',
                color: activeFilter === BatchStatuses.BATCH_STORED ? '#FFFFFF' : '#495057',
                borderRadius: '10px',
                padding: '1px 6px',
                fontSize: '0.72rem'
              }}>
                {storedCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter(BatchStatuses.BATCH_RELEASED)}
              style={{
                padding: '6px 14px',
                borderRadius: '20px',
                fontSize: '0.82rem',
                fontWeight: 600,
                border: activeFilter === BatchStatuses.BATCH_RELEASED ? '1px solid #6C757D' : '1px solid #CED4DA',
                backgroundColor: activeFilter === BatchStatuses.BATCH_RELEASED ? '#E9ECEF' : '#FFFFFF',
                color: activeFilter === BatchStatuses.BATCH_RELEASED ? '#212529' : '#495057',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <span>BatchReleased</span>
              <span style={{
                backgroundColor: activeFilter === BatchStatuses.BATCH_RELEASED ? '#6C757D' : '#DEE2E6',
                color: activeFilter === BatchStatuses.BATCH_RELEASED ? '#FFFFFF' : '#495057',
                borderRadius: '10px',
                padding: '1px 6px',
                fontSize: '0.72rem'
              }}>
                {releasedCount}
              </span>
            </button>
          </div>

          {/* Search Box */}
          <div style={{ position: 'relative', minWidth: '240px' }}>
            <input
              type="text"
              placeholder="Search produce or batch ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 12px 8px 34px',
                borderRadius: '6px',
                border: '1px solid #CED4DA',
                fontSize: '0.85rem'
              }}
            />
            <Search size={16} color="#6C757D" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
          </div>
        </div>
      </div>

      {/* Batches Data Table */}
      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
        <div className="data-table-container" style={{ border: 'none', borderRadius: '0' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Batch ID</th>
                <th>Vegetable</th>
                <th>Category</th>
                <th>Chamber</th>
                <th>Weight (kg)</th>
                <th>Entry Date</th>
                <th>Retrieval Date</th>
                <th>Status</th>
                <th style={{ textAlign: 'center' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredBatches.length === 0 ? (
                <tr>
                  <td colSpan={9} style={{ textAlign: 'center', padding: '32px', color: '#6C757D' }}>
                    No produce batches found matching the selected filter.
                  </td>
                </tr>
              ) : (
                filteredBatches.map((batch) => {
                  const isStored = batch.Status === BatchStatuses.BATCH_STORED;

                  return (
                    <tr key={batch.BatchId} style={{ transition: 'background-color 0.15s ease' }}>
                      <td>
                        <strong style={{ color: '#2C2C2C', letterSpacing: '0.3px' }}>
                          {batch.BatchId}
                        </strong>
                      </td>
                      <td>
                        <span style={{ fontWeight: 600, color: '#2C2C2C' }}>
                          {batch.VegetableName}
                        </span>
                        {batch.FarmerName && (
                          <div style={{ fontSize: '0.74rem', color: '#6C757D' }}>
                            {batch.FarmerName}
                          </div>
                        )}
                      </td>
                      <td>
                        <span className="badge badge-gray" style={{ fontSize: '0.74rem' }}>
                          {batch.VegetableCategory}
                        </span>
                      </td>
                      <td>
                        <strong style={{ color: '#007BFF' }}>{batch.ChamberId}</strong>
                      </td>
                      <td>
                        <strong>{batch.WeightKg} kg</strong>
                      </td>
                      <td style={{ fontSize: '0.82rem', color: '#495057' }}>
                        {new Date(batch.EntryDate).toLocaleDateString()}
                      </td>
                      <td style={{ fontSize: '0.82rem', color: '#495057' }}>
                        {new Date(batch.ExpectedRetrievalDate).toLocaleDateString()}
                      </td>
                      <td>
                        {/* Status Badge */}
                        <span className={`badge ${isStored ? 'badge-green' : 'badge-gray'}`} style={{ padding: '4px 10px' }}>
                          {isStored ? 'BatchStored' : 'BatchReleased'}
                        </span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        {isStored ? (
                          <button
                            type="button"
                            className="btn btn-primary-green"
                            style={{
                              padding: '5px 12px',
                              fontSize: '0.78rem',
                              borderRadius: '4px',
                              fontWeight: 600
                            }}
                            onClick={() => handleRetrieveProduce(batch.BatchId, batch.VegetableName, batch.WeightKg)}
                            title="Click to release produce and free chamber capacity"
                          >
                            <PackageCheck size={14} />
                            <span>Retrieve Produce</span>
                          </button>
                        ) : (
                          <span style={{
                            fontSize: '0.75rem',
                            color: '#6C757D',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}>
                            <CheckCircle2 size={14} color="#6C757D" />
                            <span>Released</span>
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </PageContainer>
  );
}
