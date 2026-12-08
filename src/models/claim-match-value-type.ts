import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type ClaimMatchValueType = {
  /** The string value to match for. */
  matchValueString?: string;
  /** An array of strings to check for a match. */
  matchValueStringList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const claimMatchValueTypeSchema: Schema<ClaimMatchValueType> = s.object<ClaimMatchValueType>(
  {
    matchValueString: s.optional(s.string()),
    matchValueStringList: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
