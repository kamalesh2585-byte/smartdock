import { NavLink } from 'react-router-dom';
import {
  CalendarDays,
  CheckCheck,
  Clock3,
  Container,
  Download,
  Info,
  Truck,
} from 'lucide-react';
import { useOperations } from '../../hooks/useOperations';
import { Panel } from '../../components/ui/common';
import { NewBookingLink } from '../../components/layout/Layout';
import { AppointmentTable, exportCsv } from '../bookings/Appointments';
import { DockCards } from '../docks/Docks';
export function Dashboard() {
  const { data, isPending, error, refetch } = useOperations();
  if (isPending)
    return (
      <div className="skeleton" role="status">
        Loading warehouse workspace…
      </div>
    );
  if (error || !data)
    return (
      <div role="alert">
        Could not load sample data.{' '}
        <button onClick={() => void refetch()}>Try again</button>
      </div>
    );
  const appointments = data.appointments.filter(
    (a) => a.warehouseId === 'chennai',
  );
  const occupied = new Set(
    appointments.filter((a) => a.status === 'IN_PROGRESS').map((a) => a.dockId),
  ).size;
  const stats = [
    [
      'Appointments today',
      appointments.length,
      CalendarDays,
      'Scheduled in this warehouse',
    ],
    [
      'Trucks on site',
      appointments.filter((a) =>
        ['IN_PROGRESS', 'WAITING', 'CHECKED_IN'].includes(a.status),
      ).length,
      Truck,
      'Checked in & in operation',
    ],
    [
      'Available docks',
      data.docks.filter((d) => d.warehouseId === 'chennai' && !d.maintenance)
        .length - occupied,
      Container,
      `${occupied} occupied · 1 maintenance`,
    ],
    [
      'Completed',
      appointments.filter((a) => a.status === 'COMPLETED').length,
      CheckCheck,
      'Operations completed today',
    ],
  ] as const;
  return (
    <>
      <div className="page-title">
        <div>
          <p className="eyebrow">YOUR OPERATIONS, AT A GLANCE</p>
          <h1>Warehouse overview</h1>
          <p>Keep your docks flowing. Keep your drivers moving.</p>
        </div>
        <div className="actions">
          <button onClick={() => exportCsv({ ...data, appointments })}>
            <Download size={17} /> Export report
          </button>
          <NewBookingLink />
        </div>
      </div>
      <div className="date-line">
        <span>
          <CalendarDays size={17} /> Monday, 7 December 2026{' '}
          <span className="subtle">· Chennai · IST</span>
        </span>
        <span className="sample-label">Sample operating day</span>
      </div>
      <div className="stats">
        {stats.map(([label, value, Icon, note]) => (
          <div className="stat" key={label}>
            <div>
              <span>{label}</span>
              <Icon size={19} />
            </div>
            <strong>{value.toString().padStart(2, '0')}</strong>
            <small>{note}</small>
          </div>
        ))}
      </div>
      <div className="overview-grid">
        <Panel
          title="Dock activity"
          aside={
            <NavLink to="/docks" className="text-link">
              Manage docks
            </NavLink>
          }
        >
          <div className="legend">
            <span>
              <i className="teal" />
              In operation
            </span>
            <span>
              <i />
              Available
            </span>
            <span>
              <i className="amber" />
              Maintenance
            </span>
          </div>
          <DockCards data={data} compact />
        </Panel>
        <Panel title="Operations briefing" aside={<Clock3 size={18} />}>
          <div className="briefing-highlight">
            <span className="briefing-icon">
              <Truck size={25} />
            </span>
            <div>
              <strong>
                {appointments.filter((a) => a.status === 'CONFIRMED').length}{' '}
                scheduled arrivals
              </strong>
              <p>Ready for the next shift of movement.</p>
            </div>
          </div>
          <div className="brief-row">
            <span>Trucks waiting</span>
            <strong>
              {appointments.filter((a) => a.status === 'WAITING').length}
            </strong>
          </div>
          <div className="brief-row">
            <span>Late / no-show records</span>
            <strong>
              {appointments.filter((a) => a.status === 'NO_SHOW').length}
            </strong>
          </div>
          <div className="brief-row">
            <span>Average waiting time</span>
            <strong>Not recorded</strong>
          </div>
          <div className="notice">
            <Info size={17} />
            <p>
              Dock 06 is under maintenance. New demo bookings use eligible
              available docks.
            </p>
          </div>
          <NavLink to="/queue" className="text-link briefing-link">
            Open truck queue
          </NavLink>
        </Panel>
      </div>
      <Panel
        title="Today's appointments"
        aside={
          <NavLink className="text-link" to="/appointments">
            View all appointments
          </NavLink>
        }
      >
        <AppointmentTable data={{ ...data, appointments }} compact />
      </Panel>
    </>
  );
}
