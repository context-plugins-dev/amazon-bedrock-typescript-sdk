import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operator to use when comparing the requested model to the value: StringEquals – Requires an
 * exact match. StringLike – Supports wildcard patterns using * and ?. This is the default.
 */
export const OperatorMatchModelEntry = {
  StringEquals: "StringEquals",
  StringLike: "StringLike",
} as const;
export type OperatorMatchModelEntry =
  | (typeof OperatorMatchModelEntry)[keyof typeof OperatorMatchModelEntry]
  | (string & {});

export const operatorMatchModelEntrySchema: EnumSchema<OperatorMatchModelEntry> =
  s.enumOf<OperatorMatchModelEntry>(OperatorMatchModelEntry);
