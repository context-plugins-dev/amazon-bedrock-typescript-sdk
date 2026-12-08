import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines the relationship between the claim field value and the value or values you're matching
 * for.
 */
export const ClaimMatchOperator = {
  Equals: "EQUALS",
  Contains: "CONTAINS",
  ContainsAny: "CONTAINS_ANY",
} as const;
export type ClaimMatchOperator = (typeof ClaimMatchOperator)[keyof typeof ClaimMatchOperator] | (string & {});

export const claimMatchOperatorSchema: EnumSchema<ClaimMatchOperator> =
  s.enumOf<ClaimMatchOperator>(ClaimMatchOperator);
