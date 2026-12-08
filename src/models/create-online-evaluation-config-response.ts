import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlOutputConfigSchema,
  type BedrockAgentcoreControlOutputConfig,
} from "./bedrock-agentcore-control-output-config.js";
import {
  executionStatusAmazonBedrockOnlineEvaluationConfigsApiSchema,
  type ExecutionStatusAmazonBedrockOnlineEvaluationConfigsApi,
} from "./execution-status-amazon-bedrock-online-evaluation-configs-api.js";
import {
  statusAmazonBedrockOnlineEvaluationConfigsApiSchema,
  type StatusAmazonBedrockOnlineEvaluationConfigsApi,
} from "./status-amazon-bedrock-online-evaluation-configs-api.js";

export type CreateOnlineEvaluationConfigResponse = {
  /** The Amazon Resource Name (ARN) of the created online evaluation configuration. */
  onlineEvaluationConfigArn: string;
  /** The unique identifier of the created online evaluation configuration. */
  onlineEvaluationConfigId: string;
  /** The timestamp when the online evaluation configuration was created. */
  createdAt: string;
  outputConfig?: BedrockAgentcoreControlOutputConfig;
  /** The status of the online evaluation configuration. */
  status: StatusAmazonBedrockOnlineEvaluationConfigsApi;
  /** The execution status indicating whether the online evaluation is currently running. */
  executionStatus: ExecutionStatusAmazonBedrockOnlineEvaluationConfigsApi;
  /** The reason for failure if the online evaluation configuration creation or execution failed. */
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createOnlineEvaluationConfigResponseSchema: Schema<CreateOnlineEvaluationConfigResponse> =
  s.object<CreateOnlineEvaluationConfigResponse>(
    {
      onlineEvaluationConfigArn: s.string(),
      onlineEvaluationConfigId: s.string(),
      createdAt: s.string(),
      outputConfig: s.optional(s.lazy(() => bedrockAgentcoreControlOutputConfigSchema)),
      status: statusAmazonBedrockOnlineEvaluationConfigsApiSchema,
      executionStatus: executionStatusAmazonBedrockOnlineEvaluationConfigsApiSchema,
      failureReason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
