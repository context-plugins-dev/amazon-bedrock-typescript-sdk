import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentAliasSummarySchema, type AgentAliasSummary } from "./agent-alias-summary.js";

export type ListAgentAliasesResponse = {
  /** A list of objects, each of which contains information about an alias of the agent. */
  agentAliasSummaries: AgentAliasSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAgentAliasesResponseSchema: Schema<ListAgentAliasesResponse> =
  s.object<ListAgentAliasesResponse>(
    {
      agentAliasSummaries: s.array(s.lazy(() => agentAliasSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
