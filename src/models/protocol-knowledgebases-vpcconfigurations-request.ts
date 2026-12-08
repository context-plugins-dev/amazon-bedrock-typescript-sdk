import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol used to connect to the resource. Specify HTTP for plaintext or HTTPS for TLS. When
 * you specify HTTPS, you must also provide tlsServerName.
 */
export const ProtocolKnowledgebasesVpcconfigurationsRequest = {
  Http: "HTTP",
  Https: "HTTPS",
} as const;
export type ProtocolKnowledgebasesVpcconfigurationsRequest =
  | (typeof ProtocolKnowledgebasesVpcconfigurationsRequest)[keyof typeof ProtocolKnowledgebasesVpcconfigurationsRequest]
  | (string & {});

export const protocolKnowledgebasesVpcconfigurationsRequestSchema: EnumSchema<ProtocolKnowledgebasesVpcconfigurationsRequest> =
  s.enumOf<ProtocolKnowledgebasesVpcconfigurationsRequest>(ProtocolKnowledgebasesVpcconfigurationsRequest);
