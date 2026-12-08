import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol type of the gateway target. */
export const ProtocolTypeGetGatewayTargetResponse = {
  Mcp: "MCP",
  Http: "HTTP",
} as const;
export type ProtocolTypeGetGatewayTargetResponse =
  | (typeof ProtocolTypeGetGatewayTargetResponse)[keyof typeof ProtocolTypeGetGatewayTargetResponse]
  | (string & {});

export const protocolTypeGetGatewayTargetResponseSchema: EnumSchema<ProtocolTypeGetGatewayTargetResponse> =
  s.enumOf<ProtocolTypeGetGatewayTargetResponse>(ProtocolTypeGetGatewayTargetResponse);
