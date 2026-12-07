# API contracts

Current asynchronous in-process repository: snapshot(), createBooking(input), cancelBooking(id), addVehicle(vehicle), markNotificationsRead(). Snapshot responses are cloned; mutations update session memory and callers invalidate the Query cache. User-facing errors surface in the wizard, cancellation dialog and registration form. There is no HTTP API in Phase 1.

Future authenticated RPC contracts:

| Operation              | Request                                                      | Result / error                                              |
| ---------------------- | ------------------------------------------------------------ | ----------------------------------------------------------- |
| create_booking         | warehouse, vehicle, operation, cargo, start, idempotency key | appointment, reference; conflict with alternative slots     |
| reschedule_booking     | appointment, start, idempotency key                          | updated appointment; conflict without losing old slot       |
| transition_appointment | appointment, expected status, target status                  | state with actor/timestamp; invalid-transition or forbidden |
| verify_gate_pass       | opaque token or booking reference                            | minimal arrival information; expired/replayed/forbidden     |

Never trust caller-supplied driver identity, role or dock eligibility. Derive identity from the verified server session. Not implemented in Phase 1.
