import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modelCustomizationJobSummarySchema,
  type ModelCustomizationJobSummary,
} from "./model-customization-job-summary.js";

export type ListModelCustomizationJobsResponse = {
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Job summaries. */
  modelCustomizationJobSummaries?: ModelCustomizationJobSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listModelCustomizationJobsResponseSchema: Schema<ListModelCustomizationJobsResponse> =
  s.object<ListModelCustomizationJobsResponse>(
    {
      nextToken: s.optional(s.string()),
      modelCustomizationJobSummaries: s.optional(s.array(s.lazy(() => modelCustomizationJobSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
