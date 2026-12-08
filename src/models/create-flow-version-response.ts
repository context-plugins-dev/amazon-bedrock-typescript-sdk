import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowDefinitionSchema, type FlowDefinition } from "./flow-definition.js";
import { statusFailedSchema, type StatusFailed } from "./status-failed.js";

export type CreateFlowVersionResponse = {
  /** The name of the version. */
  name: string;
  /** The description of the version. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) of the service role with permissions to create a flow. For more
   * information, see Create a service role for flows in Amazon Bedrock in the Amazon Bedrock User
   * Guide.
   */
  executionRoleArn: string;
  /** The KMS key that the flow is encrypted with. */
  customerEncryptionKeyArn?: string;
  /** The unique identifier of the flow. */
  id: string;
  /** The Amazon Resource Name (ARN) of the flow. */
  arn: string;
  /** The status of the flow. */
  status: StatusFailed;
  /** The time at which the flow was created. */
  createdAt: Date;
  /**
   * The version of the flow that was created. Versions are numbered incrementally, starting from 1.
   */
  version: string;
  definition?: FlowDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFlowVersionResponseSchema: Schema<CreateFlowVersionResponse> =
  s.object<CreateFlowVersionResponse>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      executionRoleArn: s.string(),
      customerEncryptionKeyArn: s.optional(s.string()),
      id: s.string(),
      arn: s.string(),
      status: statusFailedSchema,
      createdAt: s.dateTime(),
      version: s.string(),
      definition: s.optional(s.lazy(() => flowDefinitionSchema)),
    },
    { additionalProperties: s.json() },
  );
