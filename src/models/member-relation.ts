import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The logical relation between conditions. Valid values: AND – All conditions must match. OR – At
 * least one condition must match.
 */
export const MemberRelation = {
  And: "AND",
  Or: "OR",
} as const;
export type MemberRelation = (typeof MemberRelation)[keyof typeof MemberRelation] | (string & {});

export const memberRelationSchema: EnumSchema<MemberRelation> = s.enumOf<MemberRelation>(MemberRelation);
