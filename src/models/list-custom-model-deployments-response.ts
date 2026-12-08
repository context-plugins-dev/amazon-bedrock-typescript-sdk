import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customModelDeploymentSummarySchema,
  type CustomModelDeploymentSummary,
} from "./custom-model-deployment-summary.js";

export type ListCustomModelDeploymentsResponse = {
  /**
   * The token for the next set of results. This value is null when there are no more results to
   * return.
   */
  nextToken?: string;
  /** A list of custom model deployment summaries. */
  modelDeploymentSummaries?: CustomModelDeploymentSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCustomModelDeploymentsResponseSchema: Schema<ListCustomModelDeploymentsResponse> =
  s.object<ListCustomModelDeploymentsResponse>(
    {
      nextToken: s.optional(s.string()),
      modelDeploymentSummaries: s.optional(s.array(s.lazy(() => customModelDeploymentSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
