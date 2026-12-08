import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { provisionedModelSummarySchema, type ProvisionedModelSummary } from "./provisioned-model-summary.js";

export type ListProvisionedModelThroughputsResponse = {
  /**
   * If there are more results than the number you specified in the maxResults field, this value is
   * returned. To see the next batch of results, include this value in the nextToken field in
   * another list request.
   */
  nextToken?: string;
  /** A list of summaries, one for each Provisioned Throughput in the response. */
  provisionedModelSummaries?: ProvisionedModelSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProvisionedModelThroughputsResponseSchema: Schema<ListProvisionedModelThroughputsResponse> =
  s.object<ListProvisionedModelThroughputsResponse>(
    {
      nextToken: s.optional(s.string()),
      provisionedModelSummaries: s.optional(s.array(s.lazy(() => provisionedModelSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
