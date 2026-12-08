import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentSummarySchema, type AgentSummary } from "./agent-summary.js";

export type ListAgentsResponse = {
  /** A list of objects, each of which contains information about an agent. */
  agentSummaries: AgentSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAgentsResponseSchema: Schema<ListAgentsResponse> = s.object<ListAgentsResponse>(
  {
    agentSummaries: s.array(s.lazy(() => agentSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
