import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentKnowledgeBaseSummarySchema,
  type AgentKnowledgeBaseSummary,
} from "./agent-knowledge-base-summary.js";

export type ListAgentKnowledgeBasesResponse = {
  /**
   * A list of objects, each of which contains information about a knowledge base associated with
   * the agent.
   */
  agentKnowledgeBaseSummaries: AgentKnowledgeBaseSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAgentKnowledgeBasesResponseSchema: Schema<ListAgentKnowledgeBasesResponse> =
  s.object<ListAgentKnowledgeBasesResponse>(
    {
      agentKnowledgeBaseSummaries: s.array(s.lazy(() => agentKnowledgeBaseSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
