import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentRuntimeVersionSummarySchema,
  type AgentRuntimeVersionSummary,
} from "./agent-runtime-version-summary.js";

export type ListAgentRuntimeVersionsByCapacityProviderOutput = {
  /** The list of agent runtime versions that are associated with the capacity provider. */
  agentRuntimes: AgentRuntimeVersionSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAgentRuntimeVersionsByCapacityProviderOutputSchema: Schema<ListAgentRuntimeVersionsByCapacityProviderOutput> =
  s.object<ListAgentRuntimeVersionsByCapacityProviderOutput>(
    {
      agentRuntimes: s.array(s.lazy(() => agentRuntimeVersionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
