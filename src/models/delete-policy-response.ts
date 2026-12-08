import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enforcementModeDeletePolicyResponseSchema,
  type EnforcementModeDeletePolicyResponse,
} from "./enforcement-mode-delete-policy-response.js";
import { policyDefinitionSchema, type PolicyDefinition } from "./policy-definition.js";
import {
  statusDeletePolicyResponseSchema,
  type StatusDeletePolicyResponse,
} from "./status-delete-policy-response.js";

export type DeletePolicyResponse = {
  /**
   * The unique identifier of the policy being deleted. This confirms which policy the deletion
   * operation targets.
   */
  policyId: string;
  /**
   * The customer-assigned name of the deleted policy. This confirms which policy was successfully
   * removed from the system and matches the name that was originally assigned during policy
   * creation.
   */
  name: string;
  /**
   * The identifier of the policy engine from which the policy was deleted. This confirms the policy
   * engine context for the deletion operation.
   */
  policyEngineId: string;
  /** The timestamp when the deleted policy was originally created. */
  createdAt: Date;
  /**
   * The timestamp when the deleted policy was last modified before deletion. This tracks the final
   * state of the policy before it was removed from the system.
   */
  updatedAt: Date;
  /**
   * The Amazon Resource Name (ARN) of the deleted policy. This globally unique identifier confirms
   * which policy resource was successfully removed.
   */
  policyArn: string;
  /**
   * The status of the policy deletion operation. This provides information about any issues that
   * occurred during the deletion process.
   */
  status: StatusDeletePolicyResponse;
  /** The enforcement mode of the deleted policy. */
  enforcementMode?: EnforcementModeDeletePolicyResponse;
  /** Exactly one member is set. */
  definition: PolicyDefinition;
  /** The human-readable description of the deleted policy. */
  description?: string;
  /**
   * Additional information about the deletion status. This provides details about the deletion
   * process or any issues that may have occurred.
   */
  statusReasons: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePolicyResponseSchema: Schema<DeletePolicyResponse> = s.object<DeletePolicyResponse>(
  {
    policyId: s.string(),
    name: s.string(),
    policyEngineId: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    policyArn: s.string(),
    status: statusDeletePolicyResponseSchema,
    enforcementMode: s.optional(s.lazy(() => enforcementModeDeletePolicyResponseSchema)),
    definition: policyDefinitionSchema,
    description: s.optional(s.string()),
    statusReasons: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
