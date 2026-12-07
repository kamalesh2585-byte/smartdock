import { useState } from 'react';
import { NavLink } from 'react-router-dom';

import { useOperations, useRefresh } from '../../hooks/useOperations';
import { repository } from '../../services/operations';
import { Empty, Panel } from '../../components/ui/common';
import { NewBookingLink } from '../../components/layout/Layout';
export function Vehicles() {
  const { data } = useOperations();
  const refresh = useRefresh();
  const [error, setError] = useState('');
  return (
    <>
      <div className="page-title">
        <div>
          <p className="eyebrow">DRIVER PORTAL</p>
          <h1>My vehicles</h1>
          <p>Your fleet, ready for its next appointment.</p>
        </div>
      </div>
      <div className="overview-grid">
        <Panel title="Registered demo vehicles">
          {data?.vehicles.map((v) => (
            <div className="list-row" key={v.id}>
              <strong>{v.registration}</strong>
              <span>
                {v.type} · {v.length} m
              </span>
            </div>
          ))}
        </Panel>
        <Panel title="Register a demo vehicle">
          <form
            className="vehicle-form"
            onSubmit={async (e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const fields = new FormData(form);
              try {
                await repository.addVehicle({
                  registration: String(fields.get('registration'))
                    .trim()
                    .toUpperCase(),
                  type: fields.get('type') === 'Rigid' ? 'Rigid' : 'Trailer',
                  length: Number(fields.get('length')),
                });
                await refresh();
                form.reset();
                setError('');
              } catch (e) {
                setError(
                  e instanceof Error ? e.message : 'Registration failed',
                );
              }
            }}
          >
            <label>
              Registration number
              <input
                name="registration"
                required
                minLength={5}
                maxLength={24}
                placeholder="TN 01 AB 1234"
              />
            </label>
            <label>
              Vehicle type
              <select name="type">
                <option>Trailer</option>
                <option>Rigid</option>
              </select>
            </label>
            <label>
              Length (metres)
              <input
                name="length"
                type="number"
                min="3"
                max="25"
                step="0.1"
                required
              />
            </label>
            {error && (
              <p role="alert" className="error">
                {error}
              </p>
            )}
            <button className="primary">Register demo vehicle</button>
          </form>
        </Panel>
      </div>
    </>
  );
}
export function Warehouses() {
  const { data } = useOperations();
  return (
    <>
      <div className="page-title">
        <div>
          <p className="eyebrow">WAREHOUSE NETWORK</p>
          <h1>Find your next destination</h1>
          <p>Browse sample warehouse locations.</p>
        </div>
      </div>
      <div className="overview-grid">
        {data?.warehouses.map((w) => (
          <Panel key={w.id} title={w.name}>
            <div className="warehouse-art">
              {w.id === 'chennai' ? 'CHN' : 'BLR'}
              <span>SMARTDOCK NETWORK</span>
            </div>
            <div className="card-body">
              <p>{w.city}</p>
              <p className="muted">{w.timezone} · Demo hours 08:00–18:00</p>
              <NewBookingLink />
            </div>
          </Panel>
        ))}
      </div>
    </>
  );
}
export function Driver() {
  return (
    <>
      <div className="page-title">
        <div>
          <p className="eyebrow">DRIVER PORTAL · DEMO</p>
          <h1>A smoother day starts here.</h1>
          <p>Plan your arrival and spend less time waiting.</p>
        </div>
        <NewBookingLink />
      </div>
      <div className="driver-hero">
        <span className="eyebrow">READY FOR YOUR NEXT STOP?</span>
        <h2>
          Your route. Your schedule.
          <br />
          Your dock appointment.
        </h2>
        <p>
          Choose a warehouse, register your vehicle, and reserve a sample visit.
        </p>
        <NavLink to="/warehouses" className="button">
          Browse warehouses
        </NavLink>
      </div>
      <div className="overview-grid">
        <Panel title="Your appointments">
          <div className="card-body">
            <p>Explore the shared demo appointment list.</p>
            <NavLink to="/appointments" className="text-link">
              Open appointments
            </NavLink>
          </div>
        </Panel>
        <Panel title="Arrival information">
          <div className="card-body">
            <p>
              Bring your booking reference and vehicle details. Secure gate
              verification will be connected in Phase 6.
            </p>
            <NavLink to="/queue" className="text-link">
              View demo queue
            </NavLink>
          </div>
        </Panel>
      </div>
    </>
  );
}
export function Queue() {
  const { data } = useOperations();
  const waiting =
    data?.appointments.filter((a) =>
      ['WAITING', 'CHECKED_IN'].includes(a.status),
    ) ?? [];
  return (
    <>
      <div className="page-title">
        <div>
          <p className="eyebrow">YARD OPERATIONS</p>
          <h1>Truck queue</h1>
          <p>
            Sample queue ordered by appointment time. Estimates are
            illustrative.
          </p>
        </div>
      </div>
      <Panel title="Waiting for a dock">
        {waiting
          .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
          .map((a, i) => (
            <div className="list-row" key={a.id}>
              <span className="queue-number">{i + 1}</span>
              <div>
                <strong>{a.reference}</strong>
                <small>
                  {
                    data?.vehicles.find((v) => v.id === a.vehicleId)
                      ?.registration
                  }
                </small>
              </div>
              <span>
                Estimated wait: {(i + 1) * 20} min{' '}
                <small>Demo estimate · not live</small>
              </span>
            </div>
          ))}
        {!waiting.length && <Empty>No trucks in the demo queue.</Empty>}
      </Panel>
      <p className="muted">
        Eligibility-aware queue estimates and authorized realtime updates are
        planned for Phase 6.
      </p>
    </>
  );
}
export function Notifications() {
  const { data } = useOperations();
  const refresh = useRefresh();
  return (
    <>
      <div className="page-title">
        <div>
          <p className="eyebrow">WORKSPACE INBOX</p>
          <h1>Notifications</h1>
          <p>In-app sample events from this session.</p>
        </div>
        <button
          disabled={!data?.notifications.some((n) => !n.read)}
          onClick={async () => {
            await repository.markNotificationsRead();
            await refresh();
          }}
        >
          Mark all as read
        </button>
      </div>
      <Panel title="Recent updates">
        {data?.notifications.map((n) => (
          <div key={n.id} className={`list-row ${n.read ? 'muted' : ''}`}>
            <span>{n.title}</span>
            <span className="sample-label">{n.read ? 'Read' : 'Unread'}</span>
          </div>
        ))}
      </Panel>
    </>
  );
}
export function Settings() {
  return (
    <>
      <div className="page-title">
        <div>
          <p className="eyebrow">APPLICATION FOUNDATION</p>
          <h1>Settings & access</h1>
        </div>
      </div>
      <Panel title="Phase 1 connection status">
        <div className="card-body">
          <p>
            <strong>Demo mode — Supabase is not connected.</strong>
          </p>
          <p>
            All visitors share the same demo view within their browser session.
            There are no real accounts, permissions or durable records.
          </p>
          <p>
            Use the theme button in the header to switch between light and dark
            mode. Reload to reset all sample data.
          </p>
          <NavLink className="text-link" to="/login">
            Authentication preview
          </NavLink>
        </div>
      </Panel>
    </>
  );
}
export function Login() {
  return (
    <>
      <div className="page-title">
        <div>
          <h1>Authentication preview</h1>
          <p>
            Secure sign-in will be implemented with Supabase Auth in Phase 3.
          </p>
        </div>
      </div>
      <Panel title="Explore SmartDock">
        <div className="card-body">
          <p>
            No credentials are collected in this prototype. Warehouse staff
            roles will only be assigned through authorized administration.
          </p>
          <NavLink className="button primary" to="/driver">
            Explore driver demo
          </NavLink>
        </div>
      </Panel>
    </>
  );
}
