import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentCollaboratorSummarySchema,
  type AgentCollaboratorSummary,
} from "./agent-collaborator-summary.js";

export type ListAgentCollaboratorsResponse = {
  /** A list of collaborator summaries. */
  agentCollaboratorSummaries: AgentCollaboratorSummary[];
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAgentCollaboratorsResponseSchema: Schema<ListAgentCollaboratorsResponse> =
  s.object<ListAgentCollaboratorsResponse>(
    {
      agentCollaboratorSummaries: s.array(s.lazy(() => agentCollaboratorSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
