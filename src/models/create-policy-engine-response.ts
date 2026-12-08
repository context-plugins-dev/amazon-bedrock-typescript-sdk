import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockPolicyEnginesApiSchema,
  type StatusAmazonBedrockPolicyEnginesApi,
} from "./status-amazon-bedrock-policy-engines-api.js";

export type CreatePolicyEngineResponse = {
  /**
   * The unique identifier for the created policy engine. This system-generated identifier consists
   * of the user name plus a 10-character generated suffix and is used for all subsequent policy
   * engine operations.
   */
  policyEngineId: string;
  /**
   * The customer-assigned name of the created policy engine. This matches the name provided in the
   * request and serves as the human-readable identifier.
   */
  name: string;
  /**
   * The timestamp when the policy engine was created. This is automatically set by the service and
   * used for auditing and lifecycle management.
   */
  createdAt: Date;
  /**
   * The timestamp when the policy engine was last updated. For newly created policy engines, this
   * matches the createdAt timestamp.
   */
  updatedAt: Date;
  /**
   * The Amazon Resource Name (ARN) of the created policy engine. This globally unique identifier
   * can be used for cross-service references and IAM policy statements.
   */
  policyEngineArn: string;
  /**
   * The current status of the policy engine. A status of ACTIVE indicates the policy engine is
   * ready for use.
   */
  status: StatusAmazonBedrockPolicyEnginesApi;
  /** The Amazon Resource Name (ARN) of the KMS key used to encrypt the policy engine data. */
  encryptionKeyArn?: string;
  /** A human-readable description of the policy engine's purpose. */
  description?: string;
  /**
   * Additional information about the policy engine status. This provides details about any failures
   * or the current state of the policy engine creation process.
   */
  statusReasons: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPolicyEngineResponseSchema: Schema<CreatePolicyEngineResponse> =
  s.object<CreatePolicyEngineResponse>(
    {
      policyEngineId: s.string(),
      name: s.string(),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      policyEngineArn: s.string(),
      status: statusAmazonBedrockPolicyEnginesApiSchema,
      encryptionKeyArn: s.optional(s.string()),
      description: s.optional(s.string()),
      statusReasons: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
