import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainOverride = {
  /**
   * The default public domain name for the gateway. The gateway advertises this domain when a
   * request doesn't select a specific domain.
   */
  defaultDomain: string;
  /**
   * Additional public domain names for the gateway, up to 10. Don't repeat the default domain or
   * list a domain more than once. A request can select one of these domains, or the default domain,
   * with the x-amzn-bedrock-agentcore-gateway-domain header. The gateway rejects a request that
   * selects a domain that isn't configured.
   */
  alternateDomains?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainOverrideSchema: Schema<DomainOverride> = s.object<DomainOverride>(
  {
    defaultDomain: s.string(),
    alternateDomains: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
