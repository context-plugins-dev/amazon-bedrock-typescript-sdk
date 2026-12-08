import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentRuntimeSchema, type AgentRuntime } from "./agent-runtime.js";

export type ListAgentRuntimeVersionsResponse = {
  /** The list of AgentCore Runtime versions. */
  agentRuntimes: AgentRuntime[];
  /** A token to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAgentRuntimeVersionsResponseSchema: Schema<ListAgentRuntimeVersionsResponse> =
  s.object<ListAgentRuntimeVersionsResponse>(
    {
      agentRuntimes: s.array(s.lazy(() => agentRuntimeSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
