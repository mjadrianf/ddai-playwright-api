import "dotenv/config";

export type EnvName = "dev" | "test";
export type AuthStrategy = "none" | "static" | "login" | "azureAd";

interface EnvConfig {
  baseURL: string;
}

// Base URLs por entorno. La demo apunta a una API pública para que el repo
// corra verde sin secretos. En tu proyecto real, cambia estas URLs.
const ENVIRONMENTS: Record<EnvName, EnvConfig> = {
  dev: { baseURL: process.env.BASE_URL_DEV || "https://restful-booker.herokuapp.com" },
  test: { baseURL: process.env.BASE_URL_TEST || "https://restful-booker.herokuapp.com" },
};

export const ENV: EnvName = (process.env.ENVIRONMENT as EnvName) || "dev";
export const config = ENVIRONMENTS[ENV];

export const auth = {
  strategy: (process.env.AUTH_STRATEGY as AuthStrategy) || "login",
  // login endpoint (demo)
  loginPath: process.env.AUTH_LOGIN_PATH || "/auth",
  username: process.env.AUTH_USERNAME || "admin",
  password: process.env.AUTH_PASSWORD || "password123",
  // static token
  staticToken: process.env.AUTH_TOKEN || "",
  // Azure AD client_credentials (caso SGDelta)
  azure: {
    tenantId: process.env.AZ_TENANT_ID || "",
    clientId: process.env.AZ_CLIENT_ID || "",
    clientSecret: process.env.AZ_CLIENT_SECRET || "",
    scope: process.env.AZ_SCOPE || "",
  },
};
