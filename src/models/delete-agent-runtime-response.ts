import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteAgentRuntimeResponseSchema,
  type StatusDeleteAgentRuntimeResponse,
} from "./status-delete-agent-runtime-response.js";

export type DeleteAgentRuntimeResponse = {
  /** The current status of the AgentCore Runtime deletion. */
  status: StatusDeleteAgentRuntimeResponse;
  /** The unique identifier of the AgentCore Runtime. */
  agentRuntimeId?: string;
  /**
   * The version of the AgentCore Runtime that was deleted. This value is present only when you
   * delete a single version.
   */
  agentRuntimeVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAgentRuntimeResponseSchema: Schema<DeleteAgentRuntimeResponse> =
  s.object<DeleteAgentRuntimeResponse>(
    {
      status: statusDeleteAgentRuntimeResponseSchema,
      agentRuntimeId: s.optional(s.string()),
      agentRuntimeVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
