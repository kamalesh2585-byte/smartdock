import { lazy, Suspense } from 'react';
const Analytics = lazy(() =>
  import('../../features/analytics/Analytics').then((m) => ({
    default: m.Analytics,
  })),
);
import { Route, Routes, NavLink } from 'react-router-dom';
import { Layout } from '../../components/layout/Layout';
import { Dashboard } from '../../features/analytics/Dashboard';
import { Appointments } from '../../features/bookings/Appointments';
import { BookingWizard } from '../../features/bookings/BookingWizard';
import { Docks } from '../../features/docks/Docks';
import {
  Driver,
  Login,
  Notifications,
  Queue,
  Settings,
  Vehicles,
  Warehouses,
} from '../../features/drivers/Pages';
export function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="book" element={<BookingWizard />} />
          <Route path="docks" element={<Docks />} />
          <Route path="queue" element={<Queue />} />
          <Route
            path="analytics"
            element={
              <Suspense fallback={<p role="status">Loading analytics...</p>}>
                <Analytics />
              </Suspense>
            }
          />
          <Route path="warehouses" element={<Warehouses />} />
          <Route path="vehicles" element={<Vehicles />} />
          <Route path="driver" element={<Driver />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<Settings />} />
          <Route path="login" element={<Login />} />
          <Route
            path="*"
            element={
              <>
                <h1>Page not found</h1>
                <NavLink to="/">Return to overview</NavLink>
              </>
            }
          />
        </Route>
      </Routes>
    </>
  );
}
