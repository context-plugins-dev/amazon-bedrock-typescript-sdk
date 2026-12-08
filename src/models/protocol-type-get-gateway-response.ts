import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Protocol applied to a gateway. */
export const ProtocolTypeGetGatewayResponse = {
  Mcp: "MCP",
} as const;
export type ProtocolTypeGetGatewayResponse =
  | (typeof ProtocolTypeGetGatewayResponse)[keyof typeof ProtocolTypeGetGatewayResponse]
  | (string & {});

export const protocolTypeGetGatewayResponseSchema: EnumSchema<ProtocolTypeGetGatewayResponse> =
  s.enumOf<ProtocolTypeGetGatewayResponse>(ProtocolTypeGetGatewayResponse);
