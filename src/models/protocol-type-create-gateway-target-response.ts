import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol type of the created gateway target. */
export const ProtocolTypeCreateGatewayTargetResponse = {
  Mcp: "MCP",
  Http: "HTTP",
} as const;
export type ProtocolTypeCreateGatewayTargetResponse =
  | (typeof ProtocolTypeCreateGatewayTargetResponse)[keyof typeof ProtocolTypeCreateGatewayTargetResponse]
  | (string & {});

export const protocolTypeCreateGatewayTargetResponseSchema: EnumSchema<ProtocolTypeCreateGatewayTargetResponse> =
  s.enumOf<ProtocolTypeCreateGatewayTargetResponse>(ProtocolTypeCreateGatewayTargetResponse);
