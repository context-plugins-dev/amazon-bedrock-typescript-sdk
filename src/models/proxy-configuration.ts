import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { proxyBypassSchema, type ProxyBypass } from "./proxy-bypass.js";
import { proxySchema, type Proxy } from "./proxy.js";

export type ProxyConfiguration = {
  /**
   * An array of 1-5 proxy server configurations for domain-based routing. Each proxy can specify
   * which domains it handles via domainPatterns, enabling flexible routing of different traffic
   * through different proxies based on destination domain.
   */
  proxies: Proxy[];
  bypass?: ProxyBypass;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxyConfigurationSchema: Schema<ProxyConfiguration> = s.object<ProxyConfiguration>(
  {
    proxies: s.array(s.lazy(() => proxySchema)),
    bypass: s.optional(s.lazy(() => proxyBypassSchema)),
  },
  { additionalProperties: s.json() },
);
