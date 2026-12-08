import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantRybwgcSchema, type StatusVariantRybwgc } from "./status-variant-rybwgc.js";
import { workloadIdentityDetailsSchema, type WorkloadIdentityDetails } from "./workload-identity-details.js";

export type CreateAgentRuntimeResponse = {
  /** The Amazon Resource Name (ARN) of the AgentCore Runtime. */
  agentRuntimeArn: string;
  workloadIdentityDetails?: WorkloadIdentityDetails;
  /** The unique identifier of the AgentCore Runtime. */
  agentRuntimeId: string;
  /** The version of the AgentCore Runtime. */
  agentRuntimeVersion: string;
  /** The timestamp when the AgentCore Runtime was created. */
  createdAt: Date;
  /** The current status of the AgentCore Runtime. */
  status: StatusVariantRybwgc;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAgentRuntimeResponseSchema: Schema<CreateAgentRuntimeResponse> =
  s.object<CreateAgentRuntimeResponse>(
    {
      agentRuntimeArn: s.string(),
      workloadIdentityDetails: s.optional(s.lazy(() => workloadIdentityDetailsSchema)),
      agentRuntimeId: s.string(),
      agentRuntimeVersion: s.string(),
      createdAt: s.dateTime(),
      status: statusVariantRybwgcSchema,
    },
    { additionalProperties: s.json() },
  );
