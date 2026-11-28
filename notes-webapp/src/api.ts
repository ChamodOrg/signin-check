import createClient, { type Middleware } from "openapi-fetch";
import type { paths } from "./generated/notes-api";
import { authorizationHeader, classifyResponse, ForbiddenError } from "./authz/client";

// Same-origin: nginx strips /api and proxies to the gateway. Authorization
// rules live in src/authz/client.ts, never here.
const authMiddleware: Middleware = {
  async onRequest({ request }) {
    const header = await authorizationHeader();
    if (header) request.headers.set("Authorization", header);
    return request;
  },
  async onResponse({ response }) {
    if ((await classifyResponse(response.status)) === "forbidden") {
      throw new ForbiddenError(response.status);
    }
    return response;
  },
};

export const notesApi = createClient<paths>({ baseUrl: "/api" });
notesApi.use(authMiddleware);
