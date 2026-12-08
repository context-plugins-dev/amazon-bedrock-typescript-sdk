import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { basicAuthSchema, type BasicAuth } from "./basic-auth.js";

/** Exactly one member is set. */
export type ProxyCredentials = {
  basicAuth?: BasicAuth;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxyCredentialsSchema: Schema<ProxyCredentials> = s.object<ProxyCredentials>(
  {
    basicAuth: s.optional(s.lazy(() => basicAuthSchema)),
  },
  { additionalProperties: s.json() },
);
