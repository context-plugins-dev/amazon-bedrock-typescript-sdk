import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enforcementModeVariantJagszcSchema,
  type EnforcementModeVariantJagszc,
} from "./enforcement-mode-variant-jagszc.js";
import { policyDefinitionSchema, type PolicyDefinition } from "./policy-definition.js";
import { statusVariantBwjuilSchema, type StatusVariantBwjuil } from "./status-variant-bwjuil.js";

export type Policy = {
  /**
   * The unique identifier for the policy. This system-generated identifier consists of the user
   * name plus a 10-character generated suffix and serves as the primary key for policy operations.
   */
  policyId: string;
  /**
   * The customer-assigned immutable name for the policy. This human-readable identifier must be
   * unique within the account and cannot exceed 48 characters.
   */
  name: string;
  /**
   * The identifier of the policy engine that manages this policy. This establishes the policy
   * engine context for policy evaluation and management.
   */
  policyEngineId: string;
  /**
   * The timestamp when the policy was originally created. This is automatically set by the service
   * and used for auditing and lifecycle management.
   */
  createdAt: Date;
  /**
   * The timestamp when the policy was last modified. This tracks the most recent changes to the
   * policy configuration or metadata.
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
   * A human-readable description of the policy's purpose and functionality. Limited to 4,096
   * characters, this helps administrators understand and manage the policy.
   */
  description?: string;
  /**
   * Additional information about the policy status. This provides details about any failures or the
   * current state of the policy lifecycle.
   */
  statusReasons: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policySchema: Schema<Policy> = s.object<Policy>(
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
