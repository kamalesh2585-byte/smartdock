import type { Snapshot } from '../../types/domain';
import { Container, Wrench } from 'lucide-react';
import { useOperations } from '../../hooks/useOperations';
import { Panel } from '../../components/ui/common';
export function DockCards({
  data,
  compact = false,
}: {
  data: Snapshot;
  compact?: boolean;
}) {
  return (
    <div className={`dock-grid ${compact ? 'compact' : ''}`}>
      {data.docks
        .filter((d) => d.warehouseId === 'chennai')
        .map((d) => {
          const active = data.appointments.find(
            (a) => a.dockId === d.id && a.status === 'IN_PROGRESS',
          );
          return (
            <div
              key={d.id}
              className={`dock-card ${d.maintenance ? 'maintenance' : active ? 'occupied' : ''}`}
            >
              <div>
                <strong>{d.name}</strong>
                {d.maintenance ? <Wrench size={17} /> : <Container size={19} />}
              </div>
              <span className="dock-state">
                {d.maintenance
                  ? 'Maintenance'
                  : active
                    ? 'In operation'
                    : 'Available'}
              </span>
              <small>
                {active
                  ? data.vehicles.find((v) => v.id === active.vehicleId)
                      ?.registration
                  : d.maintenance
                    ? 'Temporarily unavailable'
                    : d.type + ' · up to ' + d.maxLength + ' m'}
              </small>
            </div>
          );
        })}
    </div>
  );
}
export function Docks() {
  const { data } = useOperations();
  return (
    <>
      <div className="page-title">
        <div>
          <p className="eyebrow">WAREHOUSE CAPACITY</p>
          <h1>Dock management</h1>
          <p>Sample dock compatibility and current operation status.</p>
        </div>
      </div>
      <Panel title="Chennai Distribution Center">
        {data && <DockCards data={data} />}
      </Panel>
      <p className="muted">
        Dock editing, operating hours and maintenance management arrive in Phase
        4.
      </p>
    </>
  );
}
