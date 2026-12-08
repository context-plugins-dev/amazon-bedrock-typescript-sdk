import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusActiveSchema, type StatusActive } from "./status-active.js";

export type PolicyEngineSummary = {
  /** The unique identifier for the policy engine. */
  policyEngineId: string;
  /** The customer-assigned name of the policy engine. */
  name: string;
  /** The timestamp when the policy engine was originally created. */
  createdAt: Date;
  /** The timestamp when the policy engine was last modified. */
  updatedAt: Date;
  /** The Amazon Resource Name (ARN) of the policy engine. */
  policyEngineArn: string;
  /** The current status of the policy engine. */
  status: StatusActive;
  /** The Amazon Resource Name (ARN) of the KMS key used to encrypt the policy engine data. */
  encryptionKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyEngineSummarySchema: Schema<PolicyEngineSummary> = s.object<PolicyEngineSummary>(
  {
    policyEngineId: s.string(),
    name: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    policyEngineArn: s.string(),
    status: statusActiveSchema,
    encryptionKeyArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
