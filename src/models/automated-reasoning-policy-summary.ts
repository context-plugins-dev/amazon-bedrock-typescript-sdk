import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicySummary = {
  /** The Amazon Resource Name (ARN) of the policy. */
  policyArn: string;
  /** The name of the policy. */
  name: string;
  /** The description of the policy. */
  description?: string;
  /** The version of the policy. */
  version: string;
  /** The unique identifier of the policy. */
  policyId: string;
  /** The timestamp when the policy was created. */
  createdAt: Date;
  /** The timestamp when the policy was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicySummarySchema: Schema<AutomatedReasoningPolicySummary> =
  s.object<AutomatedReasoningPolicySummary>(
    {
      policyArn: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      version: s.string(),
      policyId: s.string(),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
