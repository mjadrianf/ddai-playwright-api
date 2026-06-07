import { test, expect } from "../src/fixtures/api";

test.describe("booking · validación", () => {
  test("GET de un ID inexistente devuelve 404", async ({ booking }) => {
    const res = await booking.getById(99999999);
    expect(res.status()).toBe(404);
  });

  test("PUT sin token no debe autorizar la actualización", async ({ api }) => {
    // Llamada directa sin cabecera de auth → 403/401
    const res = await api.put("/booking/1", {
      data: {
        firstname: "X", lastname: "Y", totalprice: 1, depositpaid: true,
        bookingdates: { checkin: "2026-01-01", checkout: "2026-01-02" },
      },
    });
    expect([401, 403]).toContain(res.status());
  });
});
