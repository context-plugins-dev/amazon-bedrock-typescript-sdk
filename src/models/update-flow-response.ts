import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowDefinitionSchema, type FlowDefinition } from "./flow-definition.js";
import {
  statusUpdateFlowResponseSchema,
  type StatusUpdateFlowResponse,
} from "./status-update-flow-response.js";

export type UpdateFlowResponse = {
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
  /** The Amazon Resource Name (ARN) of the KMS key that the flow was encrypted with. */
  customerEncryptionKeyArn?: string;
  /** The unique identifier of the flow. */
  id: string;
  /** The Amazon Resource Name (ARN) of the flow. */
  arn: string;
  /**
   * The status of the flow. When you submit this request, the status will be NotPrepared. If
   * updating fails, the status becomes Failed.
   */
  status: StatusUpdateFlowResponse;
  /** The time at which the flow was created. */
  createdAt: Date;
  /** The time at which the flow was last updated. */
  updatedAt: Date;
  /** The version of the flow. When you update a flow, the version updated is the DRAFT version. */
  version: string;
  definition?: FlowDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFlowResponseSchema: Schema<UpdateFlowResponse> = s.object<UpdateFlowResponse>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    executionRoleArn: s.string(),
    customerEncryptionKeyArn: s.optional(s.string()),
    id: s.string(),
    arn: s.string(),
    status: statusUpdateFlowResponseSchema,
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    version: s.string(),
    definition: s.optional(s.lazy(() => flowDefinitionSchema)),
  },
  { additionalProperties: s.json() },
);
