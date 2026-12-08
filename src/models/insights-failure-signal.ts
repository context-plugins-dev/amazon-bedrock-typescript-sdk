import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categoryAmazonBedrockEvaluationsApiSchema,
  type CategoryAmazonBedrockEvaluationsApi,
} from "./category-amazon-bedrock-evaluations-api.js";

export type InsightsFailureSignal = {
  /** The failure category classification for this signal. */
  category: CategoryAmazonBedrockEvaluationsApi;
  /** The evidence supporting the failure detection. */
  evidence: string;
  /** The confidence score of the failure detection. */
  confidence: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightsFailureSignalSchema: Schema<InsightsFailureSignal> = s.object<InsightsFailureSignal>(
  {
    category: categoryAmazonBedrockEvaluationsApiSchema,
    evidence: s.string(),
    confidence: s.float64(),
  },
  { additionalProperties: s.json() },
);
