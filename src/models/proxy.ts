import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalProxySchema, type ExternalProxy } from "./external-proxy.js";

/** Exactly one member is set. */
export type Proxy = {
  externalProxy?: ExternalProxy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxySchema: Schema<Proxy> = s.object<Proxy>(
  {
    externalProxy: s.optional(s.lazy(() => externalProxySchema)),
  },
  { additionalProperties: s.json() },
);
