import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enforcementModeVariantJagszcSchema,
  type EnforcementModeVariantJagszc,
} from "./enforcement-mode-variant-jagszc.js";
import { policyDefinitionSchema, type PolicyDefinition } from "./policy-definition.js";
import { statusVariantBwjuilSchema, type StatusVariantBwjuil } from "./status-variant-bwjuil.js";

export type GetPolicyResponse = {
  /**
   * The unique identifier of the retrieved policy. This matches the policy ID provided in the
   * request and serves as the system identifier for the policy.
   */
  policyId: string;
  /**
   * The customer-assigned name of the policy. This is the human-readable identifier that was
   * specified when the policy was created.
   */
  name: string;
  /**
   * The identifier of the policy engine that manages this policy. This confirms the policy engine
   * context for the retrieved policy.
   */
  policyEngineId: string;
  /** The timestamp when the policy was originally created. */
  createdAt: Date;
  /**
   * The timestamp when the policy was last modified. This tracks the most recent changes to the
   * policy configuration.
   */
  updatedAt: Date;
  /**
   * The Amazon Resource Name (ARN) of the policy. This globally unique identifier can be used for
   * cross-service references and IAM policy statements.
   */
  policyArn: string;
  /** The current status of the policy. */
  status: StatusVariantBwjuil;
  /** The current enforcement mode of the policy. */
  enforcementMode?: EnforcementModeVariantJagszc;
  /** Exactly one member is set. */
  definition: PolicyDefinition;
  /**
   * The human-readable description of the policy's purpose and functionality. This helps
   * administrators understand and manage the policy.
   */
  description?: string;
  /**
   * Additional information about the policy status. This provides details about any failures or the
   * current state of the policy.
   */
  statusReasons: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPolicyResponseSchema: Schema<GetPolicyResponse> = s.object<GetPolicyResponse>(
  {
    policyId: s.string(),
    name: s.string(),
    policyEngineId: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    policyArn: s.string(),
    status: statusVariantBwjuilSchema,
    enforcementMode: s.optional(s.lazy(() => enforcementModeVariantJagszcSchema)),
    definition: policyDefinitionSchema,
    description: s.optional(s.string()),
    statusReasons: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
