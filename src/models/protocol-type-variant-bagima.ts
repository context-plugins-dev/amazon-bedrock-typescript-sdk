import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated protocol type for the gateway. */
export const ProtocolTypeVariantBagima = {
  Mcp: "MCP",
} as const;
export type ProtocolTypeVariantBagima =
  | (typeof ProtocolTypeVariantBagima)[keyof typeof ProtocolTypeVariantBagima]
  | (string & {});

export const protocolTypeVariantBagimaSchema: EnumSchema<ProtocolTypeVariantBagima> =
  s.enumOf<ProtocolTypeVariantBagima>(ProtocolTypeVariantBagima);
