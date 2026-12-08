import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentAclMembershipSchema, type DocumentAclMembership } from "./document-acl-membership.js";

export type DocumentAcl = {
  allowList?: DocumentAclMembership;
  denyList?: DocumentAclMembership;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentAclSchema: Schema<DocumentAcl> = s.object<DocumentAcl>(
  {
    allowList: s.optional(s.lazy(() => documentAclMembershipSchema)),
    denyList: s.optional(s.lazy(() => documentAclMembershipSchema)),
  },
  { additionalProperties: s.json() },
);
