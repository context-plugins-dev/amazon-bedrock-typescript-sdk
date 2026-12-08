import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAutomatedReasoningPolicyResponse = {
  /** The Amazon Resource Name (ARN) of the Automated Reasoning policy that you created. */
  policyArn: string;
  /**
   * The version number of the newly created Automated Reasoning policy. The initial version is
   * always DRAFT.
   */
  version: string;
  /** The name of the Automated Reasoning policy. */
  name: string;
  /** The description of the Automated Reasoning policy. */
  description?: string;
  /**
   * The hash of the policy definition. This is used as a concurrency token for creating policy
   * versions that you can use in your application.
   */
  definitionHash?: string;
  /** The timestamp when the policy was created. */
  createdAt: Date;
  /** The timestamp when the policy was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAutomatedReasoningPolicyResponseSchema: Schema<CreateAutomatedReasoningPolicyResponse> =
  s.object<CreateAutomatedReasoningPolicyResponse>(
    {
      policyArn: s.string(),
      version: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      definitionHash: s.optional(s.string()),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
