import { test, expect } from "../src/fixtures/api";
import { getToken } from "../src/fixtures/auth";

test.describe("auth & health", () => {
  test("la API responde al healthcheck (/ping)", async ({ booking }) => {
    const res = await booking.ping();
    expect(res.status()).toBe(201);
  });

  test("obtiene un token de autenticación", async () => {
    const token = await getToken();
    expect(token, "se esperaba un token no nulo").toBeTruthy();
  });
});
