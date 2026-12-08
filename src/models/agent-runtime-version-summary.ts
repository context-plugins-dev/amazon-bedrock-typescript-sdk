import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockOperationsApiSchema,
  type StatusAmazonBedrockOperationsApi,
} from "./status-amazon-bedrock-operations-api.js";

export type AgentRuntimeVersionSummary = {
  /** The Amazon Resource Name (ARN) of the agent runtime. */
  agentRuntimeArn: string;
  /** The version of the agent runtime. */
  agentRuntimeVersion: string;
  /** The current status of the agent runtime version. */
  status: StatusAmazonBedrockOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentRuntimeVersionSummarySchema: Schema<AgentRuntimeVersionSummary> =
  s.object<AgentRuntimeVersionSummary>(
    {
      agentRuntimeArn: s.string(),
      agentRuntimeVersion: s.string(),
      status: statusAmazonBedrockOperationsApiSchema,
    },
    { additionalProperties: s.json() },
  );
