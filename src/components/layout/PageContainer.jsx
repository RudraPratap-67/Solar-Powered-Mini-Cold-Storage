import React from 'react';

export default function PageContainer({ title, subtitle, actions, children }) {
  return (
    <div className="content-area">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 className="page-title">{title}</h1>
          {subtitle && <p className="page-subtitle">{subtitle}</p>}
        </div>
        {actions && (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            {actions}
          </div>
        )}
      </div>

      <div className="page-body">
        {children}
      </div>
    </div>
  );
}
