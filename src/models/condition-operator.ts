import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The logical operator for combining users and groups within this condition. Valid values: AND –
 * Both a user match and a group match are required. OR – Either a user match or a group match is
 * sufficient.
 */
export const ConditionOperator = {
  And: "AND",
  Or: "OR",
} as const;
export type ConditionOperator = (typeof ConditionOperator)[keyof typeof ConditionOperator] | (string & {});

export const conditionOperatorSchema: EnumSchema<ConditionOperator> =
  s.enumOf<ConditionOperator>(ConditionOperator);
