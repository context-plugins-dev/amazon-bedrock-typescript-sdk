import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantMuzncdSchema, type StatusVariantMuzncd } from "./status-variant-muzncd.js";

export type PolicyEngine = {
  /**
   * The unique identifier for the policy engine. This system-generated identifier consists of the
   * user name plus a 10-character generated suffix and serves as the primary key for policy engine
   * operations.
   */
  policyEngineId: string;
  /**
   * The customer-assigned immutable name for the policy engine. This human-readable identifier must
   * be unique within the account and cannot exceed 48 characters.
   */
  name: string;
  /**
   * The timestamp when the policy engine was originally created. This is automatically set by the
   * service and used for auditing and lifecycle management.
   */
  createdAt: Date;
  /**
   * The timestamp when the policy engine was last modified. This tracks the most recent changes to
   * the policy engine configuration or metadata.
   */
  updatedAt: Date;
  /**
   * The Amazon Resource Name (ARN) of the policy engine. This globally unique identifier can be
   * used for cross-service references and IAM policy statements.
   */
  policyEngineArn: string;
  /** The current status of the policy engine. */
  status: StatusVariantMuzncd;
  /** The Amazon Resource Name (ARN) of the KMS key used to encrypt the policy engine data. */
  encryptionKeyArn?: string;
  /**
   * A human-readable description of the policy engine's purpose and scope. Limited to 4,096
   * characters, this helps administrators understand the policy engine's role in the overall
   * governance strategy.
   */
  description?: string;
  /**
   * Additional information about the policy engine status. This provides details about any failures
   * or the current state of the policy engine lifecycle.
   */
  statusReasons: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyEngineSchema: Schema<PolicyEngine> = s.object<PolicyEngine>(
  {
    policyEngineId: s.string(),
    name: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    policyEngineArn: s.string(),
    status: statusVariantMuzncdSchema,
    encryptionKeyArn: s.optional(s.string()),
    description: s.optional(s.string()),
    statusReasons: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
