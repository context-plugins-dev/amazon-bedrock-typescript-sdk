import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentVersionSummarySchema, type AgentVersionSummary } from "./agent-version-summary.js";

export type ListAgentVersionsResponse = {
  /** A list of objects, each of which contains information about a version of the agent. */
  agentVersionSummaries: AgentVersionSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAgentVersionsResponseSchema: Schema<ListAgentVersionsResponse> =
  s.object<ListAgentVersionsResponse>(
    {
      agentVersionSummaries: s.array(s.lazy(() => agentVersionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
