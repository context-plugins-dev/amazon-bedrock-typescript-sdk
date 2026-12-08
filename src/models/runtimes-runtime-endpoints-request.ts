import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuntimesRuntimeEndpointsRequest = {
  /** The name of the AgentCore Runtime endpoint. */
  name: string;
  /** The version of the AgentCore Runtime to use for the endpoint. */
  agentRuntimeVersion?: string;
  /** The description of the AgentCore Runtime endpoint. */
  description?: string;
  /** A unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /**
   * A map of tag keys and values to assign to the agent runtime endpoint. Tags enable you to
   * categorize your resources in different ways, for example, by purpose, owner, or environment.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runtimesRuntimeEndpointsRequestSchema: Schema<RuntimesRuntimeEndpointsRequest> =
  s.object<RuntimesRuntimeEndpointsRequest>(
    {
      name: s.string(),
      agentRuntimeVersion: s.optional(s.string()),
      description: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
