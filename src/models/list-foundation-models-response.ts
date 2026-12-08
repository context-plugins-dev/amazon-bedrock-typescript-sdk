import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { foundationModelSummarySchema, type FoundationModelSummary } from "./foundation-model-summary.js";

export type ListFoundationModelsResponse = {
  /** A list of Amazon Bedrock foundation models. */
  modelSummaries?: FoundationModelSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFoundationModelsResponseSchema: Schema<ListFoundationModelsResponse> =
  s.object<ListFoundationModelsResponse>(
    {
      modelSummaries: s.optional(s.array(s.lazy(() => foundationModelSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
