import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantMuzncdSchema, type StatusVariantMuzncd } from "./status-variant-muzncd.js";

export type GetPolicyEngineResponse = {
  /**
   * The unique identifier of the retrieved policy engine. This matches the policy engine ID
   * provided in the request and serves as the system identifier.
   */
  policyEngineId: string;
  /**
   * The customer-assigned name of the policy engine. This is the human-readable identifier that was
   * specified when the policy engine was created.
   */
  name: string;
  /** The timestamp when the policy engine was originally created. */
  createdAt: Date;
  /**
   * The timestamp when the policy engine was last modified. This tracks the most recent changes to
   * the policy engine configuration.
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
   * The human-readable description of the policy engine's purpose and scope. This helps
   * administrators understand the policy engine's role in governance.
   */
  description?: string;
  /**
   * Additional information about the policy engine status. This provides details about any failures
   * or the current state of the policy engine.
   */
  statusReasons: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPolicyEngineResponseSchema: Schema<GetPolicyEngineResponse> =
  s.object<GetPolicyEngineResponse>(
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
