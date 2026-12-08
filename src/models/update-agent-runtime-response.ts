import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateAgentRuntimeResponseSchema,
  type StatusUpdateAgentRuntimeResponse,
} from "./status-update-agent-runtime-response.js";
import { workloadIdentityDetailsSchema, type WorkloadIdentityDetails } from "./workload-identity-details.js";

export type UpdateAgentRuntimeResponse = {
  /** The Amazon Resource Name (ARN) of the updated AgentCore Runtime. */
  agentRuntimeArn: string;
  /** The unique identifier of the updated AgentCore Runtime. */
  agentRuntimeId: string;
  workloadIdentityDetails?: WorkloadIdentityDetails;
  /** The version of the updated AgentCore Runtime. */
  agentRuntimeVersion: string;
  /** The timestamp when the AgentCore Runtime was created. */
  createdAt: Date;
  /** The timestamp when the AgentCore Runtime was last updated. */
  lastUpdatedAt: Date;
  /** The current status of the updated AgentCore Runtime. */
  status: StatusUpdateAgentRuntimeResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAgentRuntimeResponseSchema: Schema<UpdateAgentRuntimeResponse> =
  s.object<UpdateAgentRuntimeResponse>(
    {
      agentRuntimeArn: s.string(),
      agentRuntimeId: s.string(),
      workloadIdentityDetails: s.optional(s.lazy(() => workloadIdentityDetailsSchema)),
      agentRuntimeVersion: s.string(),
      createdAt: s.dateTime(),
      lastUpdatedAt: s.dateTime(),
      status: statusUpdateAgentRuntimeResponseSchema,
    },
    { additionalProperties: s.json() },
  );
