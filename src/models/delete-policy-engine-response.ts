import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeletePolicyEngineResponseSchema,
  type StatusDeletePolicyEngineResponse,
} from "./status-delete-policy-engine-response.js";

export type DeletePolicyEngineResponse = {
  /**
   * The unique identifier of the policy engine being deleted. This confirms which policy engine the
   * deletion operation targets.
   */
  policyEngineId: string;
  /** The customer-assigned name of the deleted policy engine. */
  name: string;
  /** The timestamp when the deleted policy engine was originally created. */
  createdAt: Date;
  /**
   * The timestamp when the deleted policy engine was last modified before deletion. This tracks the
   * final state of the policy engine before it was removed from the system.
   */
  updatedAt: Date;
  /**
   * The Amazon Resource Name (ARN) of the deleted policy engine. This globally unique identifier
   * confirms which policy engine resource was successfully removed.
   */
  policyEngineArn: string;
  /**
   * The status of the policy engine deletion operation. This provides status about any issues that
   * occurred during the deletion process.
   */
  status: StatusDeletePolicyEngineResponse;
  /** The Amazon Resource Name (ARN) of the KMS key used to encrypt the policy engine data. */
  encryptionKeyArn?: string;
  /** The human-readable description of the deleted policy engine. */
  description?: string;
  /**
   * Additional information about the deletion status. This provides details about the deletion
   * process or any issues that may have occurred.
   */
  statusReasons: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePolicyEngineResponseSchema: Schema<DeletePolicyEngineResponse> =
  s.object<DeletePolicyEngineResponse>(
    {
      policyEngineId: s.string(),
      name: s.string(),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      policyEngineArn: s.string(),
      status: statusDeletePolicyEngineResponseSchema,
      encryptionKeyArn: s.optional(s.string()),
      description: s.optional(s.string()),
      statusReasons: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
