import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The data type of the claim value to check for. Use STRING if you want to find an exact match to a
 * string you define. Use STRING_ARRAY if you want to fnd a match to at least one value in an array
 * you define.
 */
export const InboundTokenClaimValueType = {
  String: "STRING",
  StringArray: "STRING_ARRAY",
} as const;
export type InboundTokenClaimValueType =
  | (typeof InboundTokenClaimValueType)[keyof typeof InboundTokenClaimValueType]
  | (string & {});

export const inboundTokenClaimValueTypeSchema: EnumSchema<InboundTokenClaimValueType> =
  s.enumOf<InboundTokenClaimValueType>(InboundTokenClaimValueType);
