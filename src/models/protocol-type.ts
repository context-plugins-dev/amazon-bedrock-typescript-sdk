import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol type of the gateway. */
export const ProtocolType = {
  Mcp: "MCP",
} as const;
export type ProtocolType = (typeof ProtocolType)[keyof typeof ProtocolType] | (string & {});

export const protocolTypeSchema: EnumSchema<ProtocolType> = s.enumOf<ProtocolType>(ProtocolType);
