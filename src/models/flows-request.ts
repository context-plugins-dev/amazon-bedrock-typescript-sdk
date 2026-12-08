import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowDefinitionSchema, type FlowDefinition } from "./flow-definition.js";

export type FlowsRequest = {
  /** A name for the flow. */
  name: string;
  /** A description for the flow. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) of the service role with permissions to create and manage a
   * flow. For more information, see Create a service role for flows in Amazon Bedrock in the Amazon
   * Bedrock User Guide.
   */
  executionRoleArn: string;
  /** The Amazon Resource Name (ARN) of the KMS key to encrypt the flow. */
  customerEncryptionKeyArn?: string;
  definition?: FlowDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowsRequestSchema: Schema<FlowsRequest> = s.object<FlowsRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    executionRoleArn: s.string(),
    customerEncryptionKeyArn: s.optional(s.string()),
    definition: s.optional(s.lazy(() => flowDefinitionSchema)),
  },
  { additionalProperties: s.json() },
);
