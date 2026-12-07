import { NavLink, Outlet } from 'react-router-dom';
import {
  Activity,
  Bell,
  Building2,
  CalendarDays,
  ChartNoAxesCombined,
  Container,
  LayoutDashboard,
  Menu,
  Moon,
  Plus,
  Settings,
  Sun,
  Truck,
  Users,
  Warehouse,
} from 'lucide-react';
import { useState } from 'react';
const links = [
  ['/', 'Overview', LayoutDashboard],
  ['/appointments', 'Appointments', CalendarDays],
  ['/docks', 'Dock management', Container],
  ['/queue', 'Truck queue', Users],
  ['/analytics', 'Analytics', ChartNoAxesCombined],
  ['/warehouses', 'Warehouses', Building2],
  ['/vehicles', 'My vehicles', Truck],
  ['/driver', 'Driver portal', Activity],
] as const;
export function Layout() {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <div className={dark ? 'app dark' : 'app'}>
      <aside className={`sidebar ${open ? 'expanded' : ''}`}>
        <NavLink to="/" className="brand">
          <span className="brand-mark">
            <Warehouse size={25} />
          </span>
          SmartDock<span className="brand-dot">.</span>
        </NavLink>
        <div className="workspace">
          <span className="workspace-icon">CD</span>
          <div>
            Chennai Distribution<small>Warehouse workspace</small>
          </div>
        </div>
        <p className="nav-label">WORKSPACE</p>
        <nav>
          {links.map(([url, label, Icon]) => (
            <NavLink key={url} to={url} end onClick={() => setOpen(false)}>
              <Icon size={19} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="demo-note">
            <span className="demo-dot" /> Phase 1 · Demo workspace
            <p>Explore with sample data. No backend is connected.</p>
          </div>
          <NavLink to="/settings">
            <Settings size={18} /> Settings
          </NavLink>
          <div className="user">
            <span className="avatar">AK</span>
            <div>
              Alex Kumar<small>Demo warehouse admin</small>
            </div>
          </div>
        </div>
      </aside>
      <div className="main-wrap">
        <header className="topbar">
          <button
            className="icon-button mobile-menu"
            aria-label="Toggle navigation"
            onClick={() => setOpen(!open)}
          >
            <Menu />
          </button>
          <span className="breadcrumb">
            Workspace <span>/</span>{' '}
            <strong>Chennai Distribution Center</strong>
          </span>
          <div className="top-actions">
            <span className="demo-chip">DEMO MODE</span>
            <button
              className="icon-button"
              aria-label="Toggle color theme"
              onClick={() => setDark(!dark)}
            >
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <NavLink
              className="icon-button"
              aria-label="Notifications"
              to="/notifications"
            >
              <Bell size={19} />
            </NavLink>
            <span className="avatar small">AK</span>
          </div>
        </header>
        <main id="main-content">
          <Outlet />
        </main>
        <footer>
          SmartDock <span>Designed to keep your warehouse moving.</span>
          <span>Sample data · 7 Dec 2026 · IST</span>
        </footer>
      </div>
    </div>
  );
}
export function NewBookingLink() {
  return (
    <NavLink className="button primary" to="/book">
      <Plus size={18} /> New appointment
    </NavLink>
  );
}
