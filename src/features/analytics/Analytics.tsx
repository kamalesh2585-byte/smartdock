import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useOperations } from '../../hooks/useOperations';
import { Panel } from '../../components/ui/common';
export function Analytics() {
  const { data } = useOperations();
  const chart = ['Loading', 'Unloading'].map((operation) => ({
    operation,
    appointments:
      data?.appointments.filter(
        (a) => a.operation === operation && a.status !== 'CANCELLED',
      ).length ?? 0,
  }));
  return (
    <>
      <div className="page-title">
        <div>
          <p className="eyebrow">OPERATIONAL INSIGHTS</p>
          <h1>Analytics</h1>
          <p>
            Calculated from the current sample dataset, including session
            bookings.
          </p>
        </div>
      </div>
      <Panel title="Appointments by operation · all demo warehouses">
        <div className="chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chart}>
              <XAxis dataKey="operation" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar
                dataKey="appointments"
                fill="#168675"
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>
    </>
  );
}
