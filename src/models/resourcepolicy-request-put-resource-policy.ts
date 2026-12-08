import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourcepolicyRequestPutResourcePolicy = {
  /** The JSON-formatted resource policy to associate with the knowledge base. */
  policy: string;
  /**
   * The expected revision identifier of the resource policy. Use this to prevent conflicts when
   * multiple users update the same policy concurrently. Specify the revisionId from the most recent
   * GetResourcePolicy or PutResourcePolicy response.
   */
  expectedRevisionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourcepolicyRequestPutResourcePolicySchema: Schema<ResourcepolicyRequestPutResourcePolicy> =
  s.object<ResourcepolicyRequestPutResourcePolicy>(
    {
      policy: s.string(),
      expectedRevisionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
