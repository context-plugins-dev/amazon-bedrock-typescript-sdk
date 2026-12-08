import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enforcementModeUpdatePolicyResponseSchema,
  type EnforcementModeUpdatePolicyResponse,
} from "./enforcement-mode-update-policy-response.js";
import { policyDefinitionSchema, type PolicyDefinition } from "./policy-definition.js";
import {
  statusUpdatePolicyResponseSchema,
  type StatusUpdatePolicyResponse,
} from "./status-update-policy-response.js";

export type UpdatePolicyResponse = {
  /** The unique identifier of the updated policy. */
  policyId: string;
  /** The name of the updated policy. */
  name: string;
  /** The identifier of the policy engine managing the updated policy. */
  policyEngineId: string;
  /** The original creation timestamp of the policy. */
  createdAt: Date;
  /** The timestamp when the policy was last updated. */
  updatedAt: Date;
  /** The ARN of the updated policy. */
  policyArn: string;
  /** The current status of the updated policy. */
  status: StatusUpdatePolicyResponse;
  /** The current enforcement mode of the updated policy. */
  enforcementMode?: EnforcementModeUpdatePolicyResponse;
  /** Exactly one member is set. */
  definition: PolicyDefinition;
  /** The updated description of the policy. */
  description?: string;
  /** Additional information about the update status. */
  statusReasons: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePolicyResponseSchema: Schema<UpdatePolicyResponse> = s.object<UpdatePolicyResponse>(
  {
    policyId: s.string(),
    name: s.string(),
    policyEngineId: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    policyArn: s.string(),
    status: statusUpdatePolicyResponseSchema,
    enforcementMode: s.optional(s.lazy(() => enforcementModeUpdatePolicyResponseSchema)),
    definition: policyDefinitionSchema,
    description: s.optional(s.string()),
    statusReasons: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
