import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowDefinitionSchema, type FlowDefinition } from "./flow-definition.js";

export type FlowsRequestCreateFlow = {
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
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Any tags that you want to attach to the flow. For more information, see Tagging resources in
   * Amazon Bedrock.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowsRequestCreateFlowSchema: Schema<FlowsRequestCreateFlow> = s.object<FlowsRequestCreateFlow>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    executionRoleArn: s.string(),
    customerEncryptionKeyArn: s.optional(s.string()),
    definition: s.optional(s.lazy(() => flowDefinitionSchema)),
    clientToken: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
