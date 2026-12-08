import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { proxyCredentialsSchema, type ProxyCredentials } from "./proxy-credentials.js";

export type ExternalProxy = {
  /** The hostname of the proxy server. Must be a valid DNS hostname (maximum 253 characters). */
  server: string;
  /** The port number of the proxy server. Valid range: 1-65535. */
  port: number;
  /**
   * Optional array of domain patterns that should route through this specific proxy. Supports
   * .example.com for subdomain matching (matches any subdomain of example.com) or example.com for
   * exact domain matching. If omitted, this proxy acts as a catch-all for domains not matched by
   * other proxies. Maximum 100 patterns per proxy, each up to 253 characters.
   */
  domainPatterns?: string[];
  /** Exactly one member is set. */
  credentials?: ProxyCredentials;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const externalProxySchema: Schema<ExternalProxy> = s.object<ExternalProxy>(
  {
    server: s.string(),
    port: s.int(),
    domainPatterns: s.optional(s.array(s.string())),
    credentials: s.optional(s.lazy(() => proxyCredentialsSchema)),
  },
  { additionalProperties: s.json() },
);
