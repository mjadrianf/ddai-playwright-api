import { test as base, APIRequestContext, request } from "@playwright/test";
import { config } from "../config/env";
import { getToken } from "./auth";
import { BookingClient } from "../clients/BookingClient";

type Fixtures = {
  api: APIRequestContext;     // contexto base, baseURL inyectada
  token: string | null;       // token según estrategia (una vez por test)
  booking: BookingClient;     // service-object de ejemplo (POM para API)
};

export const test = base.extend<Fixtures>({
  api: async ({}, use) => {
    const ctx = await request.newContext({ baseURL: config.baseURL });
    await use(ctx);
    await ctx.dispose();
  },

  token: async ({}, use) => {
    const t = await getToken();
    await use(t);
  },

  booking: async ({ api, token }, use) => {
    await use(new BookingClient(api, token));
  },
});

export { expect } from "@playwright/test";
