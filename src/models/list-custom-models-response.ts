import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customModelSummarySchema, type CustomModelSummary } from "./custom-model-summary.js";

export type ListCustomModelsResponse = {
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Model summaries. */
  modelSummaries?: CustomModelSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCustomModelsResponseSchema: Schema<ListCustomModelsResponse> =
  s.object<ListCustomModelsResponse>(
    {
      nextToken: s.optional(s.string()),
      modelSummaries: s.optional(s.array(s.lazy(() => customModelSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
