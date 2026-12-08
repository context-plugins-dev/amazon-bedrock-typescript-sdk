import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAutomatedReasoningPolicyResponse = {
  /** The Amazon Resource Name (ARN) of the policy. */
  policyArn: string;
  /** The name of the policy. */
  name: string;
  /** The version of the policy. */
  version: string;
  /** The unique identifier of the policy. */
  policyId: string;
  /** The description of the policy. */
  description?: string;
  /** The hash of the policy definition used as a concurrency token. */
  definitionHash: string;
  /**
   * The Amazon Resource Name (ARN) of the KMS key used to encrypt the automated reasoning policy
   * and its associated artifacts. If a KMS key is not provided during the initial
   * CreateAutomatedReasoningPolicyRequest, the kmsKeyArn won't be included in the
   * GetAutomatedReasoningPolicyResponse.
   */
  kmsKeyArn?: string;
  /** The timestamp when the policy was created. */
  createdAt?: Date;
  /** The timestamp when the policy was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutomatedReasoningPolicyResponseSchema: Schema<GetAutomatedReasoningPolicyResponse> =
  s.object<GetAutomatedReasoningPolicyResponse>(
    {
      policyArn: s.string(),
      name: s.string(),
      version: s.string(),
      policyId: s.string(),
      description: s.optional(s.string()),
      definitionHash: s.string(),
      kmsKeyArn: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
