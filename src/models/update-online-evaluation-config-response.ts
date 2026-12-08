import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  executionStatusAmazonBedrockOnlineEvaluationConfigsApiSchema,
  type ExecutionStatusAmazonBedrockOnlineEvaluationConfigsApi,
} from "./execution-status-amazon-bedrock-online-evaluation-configs-api.js";
import {
  statusAmazonBedrockOnlineEvaluationConfigsApiSchema,
  type StatusAmazonBedrockOnlineEvaluationConfigsApi,
} from "./status-amazon-bedrock-online-evaluation-configs-api.js";

export type UpdateOnlineEvaluationConfigResponse = {
  /** The Amazon Resource Name (ARN) of the updated online evaluation configuration. */
  onlineEvaluationConfigArn: string;
  /** The unique identifier of the updated online evaluation configuration. */
  onlineEvaluationConfigId: string;
  /** The timestamp when the online evaluation configuration was last updated. */
  updatedAt: string;
  /** The status of the online evaluation configuration. */
  status: StatusAmazonBedrockOnlineEvaluationConfigsApi;
  /** The execution status indicating whether the online evaluation is currently running. */
  executionStatus: ExecutionStatusAmazonBedrockOnlineEvaluationConfigsApi;
  /** The reason for failure if the online evaluation configuration update or execution failed. */
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateOnlineEvaluationConfigResponseSchema: Schema<UpdateOnlineEvaluationConfigResponse> =
  s.object<UpdateOnlineEvaluationConfigResponse>(
    {
      onlineEvaluationConfigArn: s.string(),
      onlineEvaluationConfigId: s.string(),
      updatedAt: s.string(),
      status: statusAmazonBedrockOnlineEvaluationConfigsApiSchema,
      executionStatus: executionStatusAmazonBedrockOnlineEvaluationConfigsApiSchema,
      failureReason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
