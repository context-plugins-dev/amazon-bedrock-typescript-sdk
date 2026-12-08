import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowDefinitionSchema, type FlowDefinition } from "./flow-definition.js";
import {
  statusAmazonBedrockFlowsApiSchema,
  type StatusAmazonBedrockFlowsApi,
} from "./status-amazon-bedrock-flows-api.js";

export type CreateFlowResponse = {
  /** The name of the flow. */
  name: string;
  /** The description of the flow. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) of the service role with permissions to create a flow. For more
   * information, see Create a service role for flows in Amazon Bedrock in the Amazon Bedrock User
   * Guide.
   */
  executionRoleArn: string;
  /** The Amazon Resource Name (ARN) of the KMS key that you encrypted the flow with. */
  customerEncryptionKeyArn?: string;
  /** The unique identifier of the flow. */
  id: string;
  /** The Amazon Resource Name (ARN) of the flow. */
  arn: string;
  /**
   * The status of the flow. When you submit this request, the status will be NotPrepared. If
   * creation fails, the status becomes Failed.
   */
  status: StatusAmazonBedrockFlowsApi;
  /** The time at which the flow was created. */
  createdAt: Date;
  /** The time at which the flow was last updated. */
  updatedAt: Date;
  /** The version of the flow. When you create a flow, the version created is the DRAFT version. */
  version: string;
  definition?: FlowDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFlowResponseSchema: Schema<CreateFlowResponse> = s.object<CreateFlowResponse>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    executionRoleArn: s.string(),
    customerEncryptionKeyArn: s.optional(s.string()),
    id: s.string(),
    arn: s.string(),
    status: statusAmazonBedrockFlowsApiSchema,
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    version: s.string(),
    definition: s.optional(s.lazy(() => flowDefinitionSchema)),
  },
  { additionalProperties: s.json() },
);
