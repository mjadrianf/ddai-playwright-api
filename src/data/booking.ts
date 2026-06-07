import type { Booking } from "../clients/BookingClient";

let seq = 0;

/** Genera un booking válido; acepta overrides parciales. */
export function aBooking(overrides: Partial<Booking> = {}): Booking {
  seq += 1;
  return {
    firstname: `QA${seq}`,
    lastname: "DDAI",
    totalprice: 100 + seq,
    depositpaid: true,
    bookingdates: { checkin: "2026-01-01", checkout: "2026-01-05" },
    additionalneeds: "Breakfast",
    ...overrides,
  };
}
