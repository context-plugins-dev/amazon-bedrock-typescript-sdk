import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inferenceProfileSummarySchema, type InferenceProfileSummary } from "./inference-profile-summary.js";

export type ListInferenceProfilesResponse = {
  /** A list of information about each inference profile that you can use. */
  inferenceProfileSummaries?: InferenceProfileSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInferenceProfilesResponseSchema: Schema<ListInferenceProfilesResponse> =
  s.object<ListInferenceProfilesResponse>(
    {
      inferenceProfileSummaries: s.optional(s.array(s.lazy(() => inferenceProfileSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
