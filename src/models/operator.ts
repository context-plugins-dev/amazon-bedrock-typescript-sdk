import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The relationship between the metadata key and value to match when applying the metadata filter.
 */
export const Operator = {
  EqualsTo: "EQUALS_TO",
  Exists: "EXISTS",
  NotExists: "NOT_EXISTS",
  Before: "BEFORE",
  After: "AFTER",
  Contains: "CONTAINS",
  GreaterThan: "GREATER_THAN",
  GreaterThanOrEquals: "GREATER_THAN_OR_EQUALS",
  LessThan: "LESS_THAN",
  LessThanOrEquals: "LESS_THAN_OR_EQUALS",
} as const;
export type Operator = (typeof Operator)[keyof typeof Operator] | (string & {});

export const operatorSchema: EnumSchema<Operator> = s.enumOf<Operator>(Operator);
