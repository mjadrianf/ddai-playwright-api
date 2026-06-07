import { test, expect } from "../src/fixtures/api";
import { aBooking } from "../src/data/booking";

test.describe("booking · CRUD", () => {
  test("GET /booking devuelve una lista de IDs", async ({ booking }) => {
    const res = await booking.list();
    expect(res.ok()).toBeTruthy();
    const ids = await res.json();
    expect(Array.isArray(ids)).toBeTruthy();
    expect(ids.length).toBeGreaterThan(0);
    expect(ids[0]).toHaveProperty("bookingid");
  });

  test("POST crea un booking y lo devuelve con su ID", async ({ booking }) => {
    const payload = aBooking();
    const res = await booking.create(payload);
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(body).toHaveProperty("bookingid");
    expect(body.booking.firstname).toBe(payload.firstname);
  });

  test("GET /booking/:id recupera el booking creado", async ({ booking }) => {
    const created = await (await booking.create(aBooking())).json();
    const res = await booking.getById(created.bookingid);
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(body.lastname).toBe("DDAI");
  });

  test("PUT actualiza un booking existente (requiere auth)", async ({ booking }) => {
    const created = await (await booking.create(aBooking())).json();
    const updated = aBooking({ firstname: "Actualizado" });
    const res = await booking.update(created.bookingid, updated);
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(body.firstname).toBe("Actualizado");
  });

  test("DELETE elimina un booking (requiere auth)", async ({ booking }) => {
    const created = await (await booking.create(aBooking())).json();
    const res = await booking.remove(created.bookingid);
    expect(res.status()).toBe(201); // restful-booker responde 201 al borrar
  });
});
