import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuntimesRuntimeEndpointsRequestUpdateAgentRuntimeEndpoint = {
  /** The updated version of the AgentCore Runtime for the endpoint. */
  agentRuntimeVersion?: string;
  /** The updated description of the AgentCore Runtime endpoint. */
  description?: string;
  /** A unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runtimesRuntimeEndpointsRequestUpdateAgentRuntimeEndpointSchema: Schema<RuntimesRuntimeEndpointsRequestUpdateAgentRuntimeEndpoint> =
  s.object<RuntimesRuntimeEndpointsRequestUpdateAgentRuntimeEndpoint>(
    {
      agentRuntimeVersion: s.optional(s.string()),
      description: s.optional(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
