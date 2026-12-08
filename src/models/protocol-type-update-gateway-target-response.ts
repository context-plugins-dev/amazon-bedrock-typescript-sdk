import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol type of the updated gateway target. */
export const ProtocolTypeUpdateGatewayTargetResponse = {
  Mcp: "MCP",
  Http: "HTTP",
} as const;
export type ProtocolTypeUpdateGatewayTargetResponse =
  | (typeof ProtocolTypeUpdateGatewayTargetResponse)[keyof typeof ProtocolTypeUpdateGatewayTargetResponse]
  | (string & {});

export const protocolTypeUpdateGatewayTargetResponseSchema: EnumSchema<ProtocolTypeUpdateGatewayTargetResponse> =
  s.enumOf<ProtocolTypeUpdateGatewayTargetResponse>(ProtocolTypeUpdateGatewayTargetResponse);
