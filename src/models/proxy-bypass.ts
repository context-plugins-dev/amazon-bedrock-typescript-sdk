import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProxyBypass = {
  /**
   * Array of domain patterns that should bypass the proxy. Supports .amazonaws.com for subdomain
   * matching or amazonaws.com for exact domain matching. Requests to these domains connect directly
   * without using any proxy. Maximum 253 characters per pattern.
   */
  domainPatterns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxyBypassSchema: Schema<ProxyBypass> = s.object<ProxyBypass>(
  {
    domainPatterns: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
