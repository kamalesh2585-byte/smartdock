import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { NavLink } from 'react-router-dom';
import { Check } from 'lucide-react';
import { bookingSchema, operations } from '../../services/operations';
import { useOperations, useRefresh } from '../../hooks/useOperations';
import type { Appointment, BookingInput } from '../../types/domain';
export function BookingWizard() {
  const { data } = useOperations();
  const refresh = useRefresh();
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<Appointment>();
  const [error, setError] = useState('');
  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      warehouseId: 'chennai',
      vehicleId: 'v1',
      operation: 'Unloading',
      cargo: 'General',
      date: '2026-12-07',
      time: '14:00',
    },
    shouldUnregister: false,
  });
  if (result)
    return (
      <section className="panel success">
        <span className="success-icon">
          <Check />
        </span>
        <p className="eyebrow">DEMO BOOKING CONFIRMED</p>
        <h1>{result.reference}</h1>
        <p>Your sample appointment is on the schedule.</p>
        <p>
          Saved in memory until reload. No actual reservation, email or gate
          pass has been issued.
        </p>
        <NavLink className="button primary" to="/appointments">
          View appointments
        </NavLink>
      </section>
    );
  return (
    <>
      <div className="page-title">
        <div>
          <p className="eyebrow">DRIVER PORTAL</p>
          <h1>Book an appointment</h1>
          <p>A little planning. A smoother arrival.</p>
        </div>
      </div>
      <section className="panel wizard">
        <div className="steps">
          {['Warehouse & vehicle', 'Cargo & time', 'Review & confirm'].map(
            (s, i) => (
              <span className={step === i ? 'current' : ''} key={s}>
                <b>{i + 1}</b>
                {s}
              </span>
            ),
          )}
        </div>
        <form
          onSubmit={handleSubmit(async (values) => {
            if (step !== 2) return;
            try {
              setError('');
              setResult(await operations.book(values));
              await refresh();
            } catch (e) {
              setError(e instanceof Error ? e.message : 'Booking failed');
            }
          })}
        >
          <div hidden={step !== 0}>
            <h2>Where are you heading?</h2>
            <label>
              Warehouse
              <select {...register('warehouseId')}>
                {data?.warehouses.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Registered vehicle
              <select {...register('vehicleId')}>
                {data?.vehicles.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.registration} · {v.type}
                  </option>
                ))}
              </select>
            </label>
            <NavLink className="text-link" to="/vehicles">
              Manage registered vehicles
            </NavLink>
          </div>
          <div hidden={step !== 1}>
            <h2>Plan your visit</h2>
            <div className="form-grid">
              <label>
                Operation
                <select {...register('operation')}>
                  <option>Unloading</option>
                  <option>Loading</option>
                </select>
              </label>
              <label>
                Cargo category
                <select {...register('cargo')}>
                  <option>General</option>
                  <option>Refrigerated</option>
                </select>
              </label>
              <label>
                Appointment date
                <input type="date" {...register('date')} />
              </label>
              <label>
                Requested time (IST)
                <select {...register('time')}>
                  {Array.from(
                    { length: 10 },
                    (_, i) => `${String(i + 8).padStart(2, '0')}:00`,
                  ).map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
            </div>
            <p className="notice">
              Demo visits last 60 minutes. Compatibility and overlaps are
              checked in memory at confirmation. These are requested times, not
              server-confirmed availability.
            </p>
          </div>
          <div hidden={step !== 2}>
            <h2>Review your appointment</h2>
            <dl>
              <dt>Warehouse</dt>
              <dd>
                {
                  data?.warehouses.find(
                    (w) => w.id === getValues('warehouseId'),
                  )?.name
                }
              </dd>
              <dt>Vehicle</dt>
              <dd>
                {
                  data?.vehicles.find((v) => v.id === getValues('vehicleId'))
                    ?.registration
                }
              </dd>
              <dt>Visit</dt>
              <dd>
                {getValues('operation')} · {getValues('cargo')}
              </dd>
              <dt>Time</dt>
              <dd>
                {getValues('date')} at {getValues('time')} IST
              </dd>
            </dl>
            <p className="notice">
              This is a sample booking. Production reservations require an
              atomic database operation in Phase 5.
            </p>
          </div>
          {Object.entries(errors).map(([key, e]) => (
            <p key={key} className="error" role="alert">
              {key}: {e.message}
            </p>
          ))}
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <div className="wizard-actions">
            {step > 0 && (
              <button type="button" onClick={() => setStep(step - 1)}>
                Back
              </button>
            )}
            {step < 2 ? (
              <button
                key="continue"
                className="primary"
                type="button"
                onClick={async (event) => {
                  event.preventDefault();
                  if (
                    await trigger(
                      step === 0
                        ? ['warehouseId', 'vehicleId']
                        : ['operation', 'cargo', 'date', 'time'],
                    )
                  )
                    setStep(step + 1);
                }}
              >
                Continue
              </button>
            ) : (
              <button
                key="confirm"
                className="primary"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Confirming…' : 'Confirm demo booking'}
              </button>
            )}
          </div>
        </form>
      </section>
    </>
  );
}
