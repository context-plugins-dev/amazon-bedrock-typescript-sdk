import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAutomatedReasoningPolicyVersionResponse = {
  /** The versioned Amazon Resource Name (ARN) of the policy version. */
  policyArn: string;
  /** The version number of the policy version. */
  version: string;
  /** The name of the policy version. */
  name: string;
  /** The description of the policy version. */
  description?: string;
  /** The hash of the policy definition for this version. */
  definitionHash: string;
  /** The timestamp when the policy version was created. */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAutomatedReasoningPolicyVersionResponseSchema: Schema<CreateAutomatedReasoningPolicyVersionResponse> =
  s.object<CreateAutomatedReasoningPolicyVersionResponse>(
    {
      policyArn: s.string(),
      version: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      definitionHash: s.string(),
      createdAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
