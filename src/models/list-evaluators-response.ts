import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlEvaluatorSummarySchema,
  type BedrockAgentcoreControlEvaluatorSummary,
} from "./bedrock-agentcore-control-evaluator-summary.js";

export type ListEvaluatorsResponse = {
  /** The list of evaluator summaries containing basic information about each evaluator. */
  evaluators: BedrockAgentcoreControlEvaluatorSummary[];
  /** The pagination token to use in a subsequent request to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEvaluatorsResponseSchema: Schema<ListEvaluatorsResponse> = s.object<ListEvaluatorsResponse>(
  {
    evaluators: s.array(s.lazy(() => bedrockAgentcoreControlEvaluatorSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
