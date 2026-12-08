import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgentsAgentversionsAgentcollaboratorsRequestListAgentCollaborators = {
  /** The maximum number of agent collaborators to return in one page of results. */
  maxResults?: number;
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentsAgentversionsAgentcollaboratorsRequestListAgentCollaboratorsSchema: Schema<AgentsAgentversionsAgentcollaboratorsRequestListAgentCollaborators> =
  s.object<AgentsAgentversionsAgentcollaboratorsRequestListAgentCollaborators>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
