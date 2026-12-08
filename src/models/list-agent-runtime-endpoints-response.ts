import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentRuntimeEndpointSchema, type AgentRuntimeEndpoint } from "./agent-runtime-endpoint.js";

export type ListAgentRuntimeEndpointsResponse = {
  /** The list of AgentCore Runtime endpoints. */
  runtimeEndpoints: AgentRuntimeEndpoint[];
  /** A token to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAgentRuntimeEndpointsResponseSchema: Schema<ListAgentRuntimeEndpointsResponse> =
  s.object<ListAgentRuntimeEndpointsResponse>(
    {
      runtimeEndpoints: s.array(s.lazy(() => agentRuntimeEndpointSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
