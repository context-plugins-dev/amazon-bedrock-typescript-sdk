import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol type used by the gateway. */
export const ProtocolTypeGatewaySummary = {
  Mcp: "MCP",
} as const;
export type ProtocolTypeGatewaySummary =
  | (typeof ProtocolTypeGatewaySummary)[keyof typeof ProtocolTypeGatewaySummary]
  | (string & {});

export const protocolTypeGatewaySummarySchema: EnumSchema<ProtocolTypeGatewaySummary> =
  s.enumOf<ProtocolTypeGatewaySummary>(ProtocolTypeGatewaySummary);
