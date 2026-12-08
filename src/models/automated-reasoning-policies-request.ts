import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyDefinitionSchema,
  type AutomatedReasoningPolicyDefinition,
} from "./automated-reasoning-policy-definition.js";
import { tagSchema, type Tag } from "./tag.js";

export type AutomatedReasoningPoliciesRequest = {
  /**
   * A unique name for the Automated Reasoning policy. The name must be between 1 and 63 characters
   * and can contain letters, numbers, hyphens, and underscores.
   */
  name: string;
  /**
   * A description of the Automated Reasoning policy. Use this to provide context about the policy's
   * purpose and the types of validations it performs.
   */
  description?: string;
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than once.
   * If this token matches a previous request, Amazon Bedrock ignores the request but doesn't return
   * an error.
   */
  clientRequestToken?: string;
  policyDefinition?: AutomatedReasoningPolicyDefinition;
  /**
   * The identifier of the KMS key to use for encrypting the automated reasoning policy and its
   * associated artifacts. If you don't specify a KMS key, Amazon Bedrock uses an KMS managed key
   * for encryption. For enhanced security and control, you can specify a customer managed KMS key.
   */
  kmsKeyId?: string;
  /**
   * A list of tags to associate with the Automated Reasoning policy. Tags help you organize and
   * manage your policies.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPoliciesRequestSchema: Schema<AutomatedReasoningPoliciesRequest> =
  s.object<AutomatedReasoningPoliciesRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      clientRequestToken: s.optional(s.string()),
      policyDefinition: s.optional(s.lazy(() => automatedReasoningPolicyDefinitionSchema)),
      kmsKeyId: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
