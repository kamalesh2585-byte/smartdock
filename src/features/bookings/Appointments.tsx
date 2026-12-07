import { useState } from 'react';
import { Download, Search, X } from 'lucide-react';
import { useOperations, useRefresh } from '../../hooks/useOperations';
import { Badge, Empty, time } from '../../components/ui/common';
import { operations } from '../../services/operations';
import type { Appointment, Snapshot } from '../../types/domain';
export function AppointmentTable({
  data,
  compact = false,
}: {
  data: Snapshot;
  compact?: boolean;
}) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<Appointment>();
  const [error, setError] = useState('');
  const refresh = useRefresh();
  const filtered = data.appointments.filter(
    (a) =>
      (!status || a.status === status) &&
      `${a.reference} ${a.carrier} ${data.vehicles.find((v) => v.id === a.vehicleId)?.registration}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  const rows = filtered.slice(page * 6, page * 6 + 6);
  return (
    <>
      <div className="table-tools">
        <label className="search">
          <Search size={17} />
          <input
            aria-label="Search appointments"
            placeholder="Search reference, carrier or vehicle..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
          />
        </label>
        <select
          aria-label="Filter appointment status"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(0);
          }}
        >
          <option value="">All statuses</option>
          {[
            'CONFIRMED',
            'CHECKED_IN',
            'WAITING',
            'IN_PROGRESS',
            'COMPLETED',
            'CANCELLED',
            'NO_SHOW',
          ].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Appointment / carrier</th>
              <th>Vehicle</th>
              <th>Time (IST)</th>
              <th>Operation</th>
              <th>Dock</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.id}>
                <td>
                  <button
                    className="text-button reference"
                    onClick={() => {
                      setSelected(a);
                      setError('');
                    }}
                  >
                    {a.reference}
                  </button>
                  <small>{a.carrier}</small>
                </td>
                <td>
                  {
                    data.vehicles.find((v) => v.id === a.vehicleId)
                      ?.registration
                  }
                </td>
                <td>
                  {time(a.startsAt)} – {time(a.endsAt)}
                  <small>
                    {new Date(a.startsAt).toLocaleDateString('en-IN', {
                      timeZone: 'Asia/Kolkata',
                      day: 'numeric',
                      month: 'short',
                    })}
                  </small>
                </td>
                <td>
                  <span className={`operation ${a.operation.toLowerCase()}`}>
                    {a.operation === 'Loading' ? '↗' : '↙'}
                  </span>{' '}
                  {a.operation}
                </td>
                <td>{data.docks.find((d) => d.id === a.dockId)?.name}</td>
                <td>
                  <Badge status={a.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!rows.length && <Empty>No appointments match your search.</Empty>}
      <div className="table-footer">
        <span>
          {filtered.length
            ? `${page * 6 + 1}–${Math.min(page * 6 + 6, filtered.length)}`
            : '0'}{' '}
          of {filtered.length} appointments
        </span>
        <div>
          <button disabled={page === 0} onClick={() => setPage(page - 1)}>
            Previous
          </button>
          <button
            disabled={(page + 1) * 6 >= filtered.length}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      </div>
      {selected && (
        <div className="modal-backdrop">
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-title"
          >
            <button
              autoFocus
              className="close icon-button"
              aria-label="Close appointment details"
              onClick={() => setSelected(undefined)}
            >
              <X />
            </button>
            <p className="eyebrow">DEMO APPOINTMENT</p>
            <h2 id="detail-title">{selected.reference}</h2>
            <Badge
              status={
                data.appointments.find((a) => a.id === selected.id)?.status ??
                selected.status
              }
            />
            <dl>
              <dt>Carrier</dt>
              <dd>{selected.carrier}</dd>
              <dt>Cargo</dt>
              <dd>{selected.cargo}</dd>
              <dt>Arrival</dt>
              <dd>
                {new Date(selected.startsAt).toLocaleString('en-IN', {
                  timeZone: 'Asia/Kolkata',
                })}{' '}
                IST
              </dd>
            </dl>
            <p>
              Digital gate passes require the authorized backend in Phase 6.
            </p>
            {error && (
              <p role="alert" className="error">
                {error}
              </p>
            )}
            <button
              disabled={
                !['CONFIRMED', 'REQUESTED'].includes(
                  data.appointments.find((a) => a.id === selected.id)?.status ??
                    '',
                )
              }
              onClick={async () => {
                if (!window.confirm('Cancel this demo appointment?')) return;
                try {
                  await operations.cancel(selected.id);
                  await refresh();
                  setSelected(undefined);
                } catch (e) {
                  setError(
                    e instanceof Error ? e.message : 'Cancellation failed',
                  );
                }
              }}
            >
              Cancel demo appointment
            </button>
          </section>
        </div>
      )}
      {compact && (
        <p className="appointment-note">
          All appointments shown are sample records.
        </p>
      )}
    </>
  );
}
export function Appointments() {
  const { data } = useOperations();
  return (
    <>
      <div className="page-title">
        <div>
          <p className="eyebrow">PLANNING</p>
          <h1>Appointments</h1>
          <p>One schedule for every arrival and departure.</p>
        </div>
        <button onClick={() => data && exportCsv(data)}>
          <Download size={17} /> Export CSV
        </button>
      </div>
      <section className="panel">
        {data && <AppointmentTable data={data} />}
      </section>
    </>
  );
}
export function exportCsv(data: Snapshot) {
  const rows = [
    ['Reference', 'Carrier', 'Vehicle', 'Start UTC', 'Operation', 'Status'],
    ...data.appointments.map((a) => [
      a.reference,
      a.carrier,
      data.vehicles.find((v) => v.id === a.vehicleId)?.registration ?? '',
      new Date(a.startsAt).toISOString(),
      a.operation,
      a.status,
    ]),
  ];
  const safe = (s: string) =>
    `"${(/^[=+@-]/.test(s) ? "'" + s : s).replaceAll('"', '""')}"`;
  const blob = new Blob(
    [rows.map((row) => row.map(safe).join(',')).join('\r\n')],
    { type: 'text/csv;charset=utf-8' },
  );
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'smartdock-demo-appointments.csv';
  link.click();
  URL.revokeObjectURL(url);
}
