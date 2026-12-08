import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol type of the gateway target. */
export const ProtocolTypeGatewayTarget = {
  Mcp: "MCP",
  Http: "HTTP",
} as const;
export type ProtocolTypeGatewayTarget =
  | (typeof ProtocolTypeGatewayTarget)[keyof typeof ProtocolTypeGatewayTarget]
  | (string & {});

export const protocolTypeGatewayTargetSchema: EnumSchema<ProtocolTypeGatewayTarget> =
  s.enumOf<ProtocolTypeGatewayTarget>(ProtocolTypeGatewayTarget);
