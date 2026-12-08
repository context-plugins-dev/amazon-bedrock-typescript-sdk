import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockRuntimesApiSchema,
  type StatusAmazonBedrockRuntimesApi,
} from "./status-amazon-bedrock-runtimes-api.js";

export type AgentRuntime = {
  /** The Amazon Resource Name (ARN) of the agent runtime. */
  agentRuntimeArn: string;
  /** The unique identifier of the agent runtime. */
  agentRuntimeId: string;
  /** The version of the agent runtime. */
  agentRuntimeVersion: string;
  /** The name of the agent runtime. */
  agentRuntimeName: string;
  /** The description of the agent runtime. */
  description: string;
  /** The timestamp when the agent runtime was last updated. */
  lastUpdatedAt: Date;
  /** The current status of the agent runtime. */
  status: StatusAmazonBedrockRuntimesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentRuntimeSchema: Schema<AgentRuntime> = s.object<AgentRuntime>(
  {
    agentRuntimeArn: s.string(),
    agentRuntimeId: s.string(),
    agentRuntimeVersion: s.string(),
    agentRuntimeName: s.string(),
    description: s.string(),
    lastUpdatedAt: s.dateTime(),
    status: statusAmazonBedrockRuntimesApiSchema,
  },
  { additionalProperties: s.json() },
);
