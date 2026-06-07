import { request, APIRequestContext } from "@playwright/test";
import { auth, config } from "../config/env";

/**
 * Obtiene un token según la estrategia configurada (AUTH_STRATEGY).
 * Reutilizable en cualquier proyecto: solo cambian las variables de entorno.
 *
 *  - none    : sin auth
 *  - static  : token fijo desde AUTH_TOKEN
 *  - login   : POST a un endpoint de login (demo restful-booker)
 *  - azureAd : OAuth2 client_credentials contra Azure AD (caso SGDelta)
 */
export async function getToken(): Promise<string | null> {
  switch (auth.strategy) {
    case "none":
      return null;

    case "static":
      return auth.staticToken || null;

    case "login": {
      const ctx = await request.newContext({ baseURL: config.baseURL });
      const res = await ctx.post(auth.loginPath, {
        data: { username: auth.username, password: auth.password },
      });
      const body = await res.json();
      await ctx.dispose();
      return body.token ?? null;
    }

    case "azureAd": {
      const { tenantId, clientId, clientSecret, scope } = auth.azure;
      const ctx = await request.newContext();
      const res = await ctx.post(
        `https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/token`,
        {
          form: {
            grant_type: "client_credentials",
            client_id: clientId,
            client_secret: clientSecret,
            scope,
          },
        }
      );
      const body = await res.json();
      await ctx.dispose();
      return body.access_token ?? null;
    }

    default:
      return null;
  }
}
