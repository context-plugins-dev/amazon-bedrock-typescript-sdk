import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol type for the gateway. */
export const ProtocolTypeGatewaysRequestVariantGlsbuq = {
  Mcp: "MCP",
} as const;
export type ProtocolTypeGatewaysRequestVariantGlsbuq =
  | (typeof ProtocolTypeGatewaysRequestVariantGlsbuq)[keyof typeof ProtocolTypeGatewaysRequestVariantGlsbuq]
  | (string & {});

export const protocolTypeGatewaysRequestVariantGlsbuqSchema: EnumSchema<ProtocolTypeGatewaysRequestVariantGlsbuq> =
  s.enumOf<ProtocolTypeGatewaysRequestVariantGlsbuq>(ProtocolTypeGatewaysRequestVariantGlsbuq);
