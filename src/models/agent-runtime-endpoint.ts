import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockRuntimeEndpointsApiSchema,
  type StatusAmazonBedrockRuntimeEndpointsApi,
} from "./status-amazon-bedrock-runtime-endpoints-api.js";

export type AgentRuntimeEndpoint = {
  /** The name of the agent runtime endpoint. */
  name: string;
  /**
   * The live version of the agent runtime endpoint. This is the version that is currently serving
   * requests.
   */
  liveVersion?: string;
  /**
   * The target version of the agent runtime endpoint. This is the version that the endpoint is
   * being updated to.
   */
  targetVersion?: string;
  /** The Amazon Resource Name (ARN) of the agent runtime endpoint. */
  agentRuntimeEndpointArn: string;
  /** The Amazon Resource Name (ARN) of the agent runtime associated with the endpoint. */
  agentRuntimeArn: string;
  /** The current status of the agent runtime endpoint. */
  status: StatusAmazonBedrockRuntimeEndpointsApi;
  /** The unique identifier of the agent runtime endpoint. */
  id: string;
  /** The description of the agent runtime endpoint. */
  description?: string;
  /** The timestamp when the agent runtime endpoint was created. */
  createdAt: Date;
  /** The timestamp when the agent runtime endpoint was last updated. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentRuntimeEndpointSchema: Schema<AgentRuntimeEndpoint> = s.object<AgentRuntimeEndpoint>(
  {
    name: s.string(),
    liveVersion: s.optional(s.string()),
    targetVersion: s.optional(s.string()),
    agentRuntimeEndpointArn: s.string(),
    agentRuntimeArn: s.string(),
    status: statusAmazonBedrockRuntimeEndpointsApiSchema,
    id: s.string(),
    description: s.optional(s.string()),
    createdAt: s.dateTime(),
    lastUpdatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
