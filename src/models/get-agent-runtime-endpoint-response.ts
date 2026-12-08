import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantSefglxSchema, type StatusVariantSefglx } from "./status-variant-sefglx.js";

export type GetAgentRuntimeEndpointResponse = {
  /** The currently deployed version of the AgentCore Runtime on the endpoint. */
  liveVersion?: string;
  /** The target version of the AgentCore Runtime for the endpoint. */
  targetVersion?: string;
  /** The Amazon Resource Name (ARN) of the AgentCore Runtime endpoint. */
  agentRuntimeEndpointArn: string;
  /** The Amazon Resource Name (ARN) of the AgentCore Runtime. */
  agentRuntimeArn: string;
  /** The description of the AgentCore Runtime endpoint. */
  description?: string;
  /** The current status of the AgentCore Runtime endpoint. */
  status: StatusVariantSefglx;
  /** The timestamp when the AgentCore Runtime endpoint was created. */
  createdAt: Date;
  /** The timestamp when the AgentCore Runtime endpoint was last updated. */
  lastUpdatedAt: Date;
  /** The reason for failure if the AgentCore Runtime endpoint is in a failed state. */
  failureReason?: string;
  /** The name of the AgentCore Runtime endpoint. */
  name: string;
  /** The unique identifier of the AgentCore Runtime endpoint. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAgentRuntimeEndpointResponseSchema: Schema<GetAgentRuntimeEndpointResponse> =
  s.object<GetAgentRuntimeEndpointResponse>(
    {
      liveVersion: s.optional(s.string()),
      targetVersion: s.optional(s.string()),
      agentRuntimeEndpointArn: s.string(),
      agentRuntimeArn: s.string(),
      description: s.optional(s.string()),
      status: statusVariantSefglxSchema,
      createdAt: s.dateTime(),
      lastUpdatedAt: s.dateTime(),
      failureReason: s.optional(s.string()),
      name: s.string(),
      id: s.string(),
    },
    { additionalProperties: s.json() },
  );
