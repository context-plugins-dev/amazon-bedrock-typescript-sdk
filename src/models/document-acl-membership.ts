import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentAclConditionSchema, type DocumentAclCondition } from "./document-acl-condition.js";
import { memberRelationSchema, type MemberRelation } from "./member-relation.js";

export type DocumentAclMembership = {
  /**
   * The logical relation between conditions. Valid values: AND – All conditions must match. OR – At
   * least one condition must match.
   */
  memberRelation?: MemberRelation;
  /** The list of conditions that determine membership. */
  conditions?: DocumentAclCondition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentAclMembershipSchema: Schema<DocumentAclMembership> = s.object<DocumentAclMembership>(
  {
    memberRelation: s.optional(s.lazy(() => memberRelationSchema)),
    conditions: s.optional(s.array(s.lazy(() => documentAclConditionSchema))),
  },
  { additionalProperties: s.json() },
);
