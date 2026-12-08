import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowAliasSummarySchema, type FlowAliasSummary } from "./flow-alias-summary.js";

export type ListFlowAliasesResponse = {
  /** A list, each member of which contains information about an alias. */
  flowAliasSummaries: FlowAliasSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFlowAliasesResponseSchema: Schema<ListFlowAliasesResponse> =
  s.object<ListFlowAliasesResponse>(
    {
      flowAliasSummaries: s.array(s.lazy(() => flowAliasSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
