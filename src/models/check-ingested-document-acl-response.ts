import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CheckIngestedDocumentAclResponse = {
  /**
   * Specifies whether the user has access to the document based on the ingested access control list
   * (ACL). Returns true if the user is allowed access, and false otherwise.
   */
  hasAccess: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const checkIngestedDocumentAclResponseSchema: Schema<CheckIngestedDocumentAclResponse> =
  s.object<CheckIngestedDocumentAclResponse>(
    {
      hasAccess: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
