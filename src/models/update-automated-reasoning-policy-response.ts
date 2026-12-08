import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateAutomatedReasoningPolicyResponse = {
  /** The Amazon Resource Name (ARN) of the updated policy. */
  policyArn: string;
  /** The updated name of the policy. */
  name: string;
  /** The hash of the updated policy definition. */
  definitionHash: string;
  /** The timestamp when the policy was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAutomatedReasoningPolicyResponseSchema: Schema<UpdateAutomatedReasoningPolicyResponse> =
  s.object<UpdateAutomatedReasoningPolicyResponse>(
    {
      policyArn: s.string(),
      name: s.string(),
      definitionHash: s.string(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
