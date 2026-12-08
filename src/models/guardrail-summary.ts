import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailCrossRegionDetailsSchema,
  type GuardrailCrossRegionDetails,
} from "./guardrail-cross-region-details.js";
import {
  statusAmazonBedrockGuardrailsApiSchema,
  type StatusAmazonBedrockGuardrailsApi,
} from "./status-amazon-bedrock-guardrails-api.js";

export type GuardrailSummary = {
  /** The unique identifier of the guardrail. */
  id: string;
  /** The ARN of the guardrail. */
  arn: string;
  /** The status of the guardrail. */
  status: StatusAmazonBedrockGuardrailsApi;
  /** The name of the guardrail. */
  name: string;
  /** A description of the guardrail. */
  description?: string;
  /** The version of the guardrail. */
  version: string;
  /** The date and time at which the guardrail was created. */
  createdAt: Date;
  /** The date and time at which the guardrail was last updated. */
  updatedAt: Date;
  crossRegionDetails?: GuardrailCrossRegionDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailSummarySchema: Schema<GuardrailSummary> = s.object<GuardrailSummary>(
  {
    id: s.string(),
    arn: s.string(),
    status: statusAmazonBedrockGuardrailsApiSchema,
    name: s.string(),
    description: s.optional(s.string()),
    version: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    crossRegionDetails: s.optional(s.lazy(() => guardrailCrossRegionDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
