import { APIRequestContext, APIResponse } from "@playwright/test";

export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds?: string;
}

/**
 * Service-object: encapsula las llamadas al recurso /booking.
 * Los tests hablan con métodos de negocio, no con URLs sueltas.
 *
 * Nota de auth: restful-booker espera `Cookie: token=...` para PUT/DELETE.
 * En una API con Bearer (caso SGDelta) cambiarías authHeaders() por:
 *   { Authorization: `Bearer ${this.token}` }
 */
export class BookingClient {
  constructor(private api: APIRequestContext, private token: string | null) {}

  private authHeaders(): Record<string, string> {
    return this.token ? { Cookie: `token=${this.token}` } : {};
  }

  list(): Promise<APIResponse> {
    return this.api.get("/booking");
  }

  getById(id: number): Promise<APIResponse> {
    return this.api.get(`/booking/${id}`);
  }

  create(data: Booking): Promise<APIResponse> {
    return this.api.post("/booking", { data });
  }

  update(id: number, data: Booking): Promise<APIResponse> {
    return this.api.put(`/booking/${id}`, { data, headers: this.authHeaders() });
  }

  remove(id: number): Promise<APIResponse> {
    return this.api.delete(`/booking/${id}`, { headers: this.authHeaders() });
  }

  ping(): Promise<APIResponse> {
    return this.api.get("/ping");
  }
}
