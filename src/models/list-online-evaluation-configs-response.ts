import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  onlineEvaluationConfigSummarySchema,
  type OnlineEvaluationConfigSummary,
} from "./online-evaluation-config-summary.js";

export type ListOnlineEvaluationConfigsResponse = {
  /**
   * The list of online evaluation configuration summaries containing basic information about each
   * configuration.
   */
  onlineEvaluationConfigs: OnlineEvaluationConfigSummary[];
  /** The pagination token to use in a subsequent request to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOnlineEvaluationConfigsResponseSchema: Schema<ListOnlineEvaluationConfigsResponse> =
  s.object<ListOnlineEvaluationConfigsResponse>(
    {
      onlineEvaluationConfigs: s.array(s.lazy(() => onlineEvaluationConfigSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
