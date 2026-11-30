import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Warehouse, 
  PackagePlus, 
  PackageCheck, 
  Boxes, 
  SunMedium, 
  BarChart3, 
  Users,
  ShieldCheck,
  Activity
} from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    {
      to: '/dashboard',
      label: 'Farmer Dashboard',
      icon: LayoutDashboard,
      badge: null
    },
    {
      to: '/booking',
      label: 'Book Storage',
      icon: PackagePlus,
      badge: 'New Slot'
    },
    {
      to: '/inventory',
      label: 'Batch Inventory',
      icon: Boxes,
      badge: 'Live'
    },
    {
      to: '/monitoring',
      label: 'Live Telemetry',
      icon: Activity,
      badge: 'IoT'
    },
    {
      to: '/admin',
      label: 'Admin Console',
      icon: ShieldCheck,
      badge: 'Staff'
    },
    {
      to: '/chambers',
      label: 'Cold Chambers',
      icon: Warehouse,
      badge: '4 Units'
    },
    {
      to: '/store-produce',
      label: 'Store Produce',
      icon: PackagePlus,
      badge: 'Deposit'
    },
    {
      to: '/retrieve-produce',
      label: 'Retrieve Produce',
      icon: PackageCheck,
      badge: 'Dispatch'
    },
    {
      to: '/batches',
      label: 'Storage Batches',
      icon: Boxes,
      badge: null
    },
    {
      to: '/solar-unit',
      label: 'Solar & Power Unit',
      icon: SunMedium,
      badge: 'Solar'
    },
    {
      to: '/analytics',
      label: 'Analytics & Spoilage',
      icon: BarChart3,
      badge: null
    },
    {
      to: '/farmers',
      label: 'Farmer Registry',
      icon: Users,
      badge: null
    }
  ];

  return (
    <aside className="app-sidebar">
      <div>
        <div style={{ padding: '0 10px 16px', borderBottom: '1px solid var(--card-border)', marginBottom: '14px' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--text-muted)' }}>
            OOM Domain Modules
          </span>
        </div>

        <ul className="sidebar-menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/dashboard'}
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <Icon size={18} />
                  <span style={{ flex: 1 }}>{item.label}</span>
                  {item.badge && (
                    <span 
                      style={{ 
                        fontSize: '0.7rem', 
                        padding: '2px 6px', 
                        borderRadius: '4px', 
                        background: '#E9ECEF', 
                        color: '#495057', 
                        fontWeight: 600 
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="sidebar-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--agri-green)', fontWeight: 600, marginBottom: '4px' }}>
          <ShieldCheck size={16} />
          <span>NER Agro Grid</span>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.74rem', margin: 0 }}>
          Designed for smallholder vegetable preservation across North Eastern states.
        </p>
      </div>
    </aside>
  );
}
