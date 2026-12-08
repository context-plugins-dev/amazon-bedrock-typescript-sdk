import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantSefglxSchema, type StatusVariantSefglx } from "./status-variant-sefglx.js";

export type CreateAgentRuntimeEndpointResponse = {
  /** The target version of the AgentCore Runtime for the endpoint. */
  targetVersion: string;
  /** The Amazon Resource Name (ARN) of the AgentCore Runtime endpoint. */
  agentRuntimeEndpointArn: string;
  /** The Amazon Resource Name (ARN) of the AgentCore Runtime. */
  agentRuntimeArn: string;
  /** The unique identifier of the AgentCore Runtime. */
  agentRuntimeId?: string;
  /** The name of the AgentCore Runtime endpoint. */
  endpointName?: string;
  /** The current status of the AgentCore Runtime endpoint. */
  status: StatusVariantSefglx;
  /** The timestamp when the AgentCore Runtime endpoint was created. */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAgentRuntimeEndpointResponseSchema: Schema<CreateAgentRuntimeEndpointResponse> =
  s.object<CreateAgentRuntimeEndpointResponse>(
    {
      targetVersion: s.string(),
      agentRuntimeEndpointArn: s.string(),
      agentRuntimeArn: s.string(),
      agentRuntimeId: s.optional(s.string()),
      endpointName: s.optional(s.string()),
      status: statusVariantSefglxSchema,
      createdAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
