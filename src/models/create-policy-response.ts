import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enforcementModeAmazonBedrockPoliciesApiSchema,
  type EnforcementModeAmazonBedrockPoliciesApi,
} from "./enforcement-mode-amazon-bedrock-policies-api.js";
import { policyDefinitionSchema, type PolicyDefinition } from "./policy-definition.js";
import {
  statusAmazonBedrockPoliciesApiSchema,
  type StatusAmazonBedrockPoliciesApi,
} from "./status-amazon-bedrock-policies-api.js";

export type CreatePolicyResponse = {
  /**
   * The unique identifier for the created policy. This is a system-generated identifier consisting
   * of the user name plus a 10-character generated suffix, used for all subsequent policy
   * operations.
   */
  policyId: string;
  /**
   * The customer-assigned name of the created policy. This matches the name provided in the request
   * and serves as the human-readable identifier for the policy.
   */
  name: string;
  /**
   * The identifier of the policy engine that manages this policy. This confirms the policy engine
   * assignment and is used for policy evaluation routing.
   */
  policyEngineId: string;
  /**
   * The timestamp when the policy was created. This is automatically set by the service and used
   * for auditing and lifecycle management.
   */
  createdAt: Date;
  /**
   * The timestamp when the policy was last updated. For newly created policies, this matches the
   * createdAt timestamp.
   */
  updatedAt: Date;
  /**
   * The Amazon Resource Name (ARN) of the created policy. This globally unique identifier can be
   * used for cross-service references and IAM policy statements.
   */
  policyArn: string;
  /** The current status of the policy. A status of ACTIVE indicates the policy is ready for use. */
  status: StatusAmazonBedrockPoliciesApi;
  /** The enforcement mode of the created policy. */
  enforcementMode?: EnforcementModeAmazonBedrockPoliciesApi;
  /** Exactly one member is set. */
  definition: PolicyDefinition;
  /**
   * The human-readable description of the policy's purpose and functionality. This helps
   * administrators understand and manage the policy.
   */
  description?: string;
  /**
   * Additional information about the policy status. This provides details about any failures or the
   * current state of the policy creation process.
   */
  statusReasons: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPolicyResponseSchema: Schema<CreatePolicyResponse> = s.object<CreatePolicyResponse>(
  {
    policyId: s.string(),
    name: s.string(),
    policyEngineId: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    policyArn: s.string(),
    status: statusAmazonBedrockPoliciesApiSchema,
    enforcementMode: s.optional(s.lazy(() => enforcementModeAmazonBedrockPoliciesApiSchema)),
    definition: policyDefinitionSchema,
    description: s.optional(s.string()),
    statusReasons: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
