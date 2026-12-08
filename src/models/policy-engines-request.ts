import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PolicyEnginesRequest = {
  /**
   * The customer-assigned immutable name for the policy engine. This name identifies the policy
   * engine and cannot be changed after creation.
   */
  name: string;
  /**
   * A human-readable description of the policy engine's purpose and scope (1-4,096 characters).
   * This helps administrators understand the policy engine's role in the overall governance
   * strategy. Document which Gateway this engine will be associated with, what types of tools or
   * workflows it governs, and the team or service responsible for maintaining it. Clear
   * descriptions are essential when managing multiple policy engines across different services or
   * environments.
   */
  description?: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If you retry a request with the same client token, the service returns the same response
   * without creating a duplicate policy engine.
   */
  clientToken?: string;
  /** The Amazon Resource Name (ARN) of the KMS key used to encrypt the policy engine data. */
  encryptionKeyArn?: string;
  /**
   * A map of tag keys and values to assign to an AgentCore Policy. Tags enable you to categorize
   * your resources in different ways, for example, by purpose, owner, or environment.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyEnginesRequestSchema: Schema<PolicyEnginesRequest> = s.object<PolicyEnginesRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    encryptionKeyArn: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
