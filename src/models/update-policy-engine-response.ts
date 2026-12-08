import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdatePolicyEngineResponseSchema,
  type StatusUpdatePolicyEngineResponse,
} from "./status-update-policy-engine-response.js";

export type UpdatePolicyEngineResponse = {
  /** The unique identifier of the updated policy engine. */
  policyEngineId: string;
  /** The name of the updated policy engine. */
  name: string;
  /** The original creation timestamp of the policy engine. */
  createdAt: Date;
  /** The timestamp when the policy engine was last updated. */
  updatedAt: Date;
  /** The ARN of the updated policy engine. */
  policyEngineArn: string;
  /** The current status of the updated policy engine. */
  status: StatusUpdatePolicyEngineResponse;
  /** The Amazon Resource Name (ARN) of the KMS key used to encrypt the policy engine data. */
  encryptionKeyArn?: string;
  /** The updated description of the policy engine. */
  description?: string;
  /** Additional information about the update status. */
  statusReasons: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePolicyEngineResponseSchema: Schema<UpdatePolicyEngineResponse> =
  s.object<UpdatePolicyEngineResponse>(
    {
      policyEngineId: s.string(),
      name: s.string(),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      policyEngineArn: s.string(),
      status: statusUpdatePolicyEngineResponseSchema,
      encryptionKeyArn: s.optional(s.string()),
      description: s.optional(s.string()),
      statusReasons: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
