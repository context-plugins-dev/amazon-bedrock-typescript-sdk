import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionOperatorSchema, type ConditionOperator } from "./condition-operator.js";
import { documentAclGroupSchema, type DocumentAclGroup } from "./document-acl-group.js";
import { documentAclUserSchema, type DocumentAclUser } from "./document-acl-user.js";

export type DocumentAclCondition = {
  /**
   * The logical operator for combining users and groups within this condition. Valid values: AND –
   * Both a user match and a group match are required. OR – Either a user match or a group match is
   * sufficient.
   */
  conditionOperator?: ConditionOperator;
  /** The list of user entries in this condition. */
  users?: DocumentAclUser[];
  /** The list of group entries in this condition. */
  groups?: DocumentAclGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentAclConditionSchema: Schema<DocumentAclCondition> = s.object<DocumentAclCondition>(
  {
    conditionOperator: s.optional(s.lazy(() => conditionOperatorSchema)),
    users: s.optional(s.array(s.lazy(() => documentAclUserSchema))),
    groups: s.optional(s.array(s.lazy(() => documentAclGroupSchema))),
  },
  { additionalProperties: s.json() },
);
