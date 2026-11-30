import React, { useState } from 'react';
import { Boxes, Filter, Search, FileText } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import { useStorage } from '../context/StorageContext';
import { BatchStatuses } from '../data/mockData';

export default function BatchesPage() {
  const { storageBatches } = useStorage();
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBatches = storageBatches.filter(b => {
    const matchesStatus = filterStatus === 'ALL' || b.Status === filterStatus;
    const matchesSearch = 
      b.BatchId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.VegetableName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.FarmerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.ChamberId.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <PageContainer
      title="Storage Batches Registry"
      subtitle="Class: StorageBatch (+BatchId, +FarmerId, +ChamberId, +VegetableName, +WeightKg, +StorageFee, +Status)"
      actions={
        <div style={{ display: 'flex', gap: '8px' }}>
          <span className="badge badge-green">Stored: {storageBatches.filter(b => b.Status === BatchStatuses.BATCH_STORED).length}</span>
          <span className="badge badge-gray">Released: {storageBatches.filter(b => b.Status === BatchStatuses.BATCH_RELEASED).length}</span>
        </div>
      }
    >
      <div className="card" style={{ marginBottom: '20px', padding: '16px' }}>
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: '220px', position: 'relative' }}>
            <input
              type="text"
              placeholder="Search by Batch ID, Vegetable, Farmer or Chamber..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={16} color="var(--text-muted)" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #CED4DA' }}
            >
              <option value="ALL">All Batches</option>
              <option value={BatchStatuses.BATCH_STORED}>In-Storage (BatchStored)</option>
              <option value={BatchStatuses.BATCH_RELEASED}>Released (BatchReleased)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Batch ID</th>
              <th>Farmer Name & ID</th>
              <th>Produce</th>
              <th>Category</th>
              <th>Chamber</th>
              <th>Weight</th>
              <th>Fee (INR)</th>
              <th>Payment</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredBatches.length === 0 ? (
              <tr>
                <td colSpan={9} style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>
                  No storage batches match your search criteria.
                </td>
              </tr>
            ) : (
              filteredBatches.map(batch => (
                <tr key={batch.BatchId}>
                  <td><strong>{batch.BatchId}</strong></td>
                  <td>{batch.FarmerName} <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>(#{batch.FarmerId})</span></td>
                  <td>{batch.VegetableName}</td>
                  <td><span className="badge badge-gray">{batch.VegetableCategory}</span></td>
                  <td><strong>{batch.ChamberId}</strong></td>
                  <td>{batch.WeightKg} kg</td>
                  <td><strong>₹{batch.StorageFee}</strong></td>
                  <td>{batch.PaymentMethod || 'Pending'}</td>
                  <td>
                    <span className={`badge ${batch.Status === BatchStatuses.BATCH_STORED ? 'badge-green' : 'badge-gray'}`}>
                      {batch.Status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </PageContainer>
  );
}
