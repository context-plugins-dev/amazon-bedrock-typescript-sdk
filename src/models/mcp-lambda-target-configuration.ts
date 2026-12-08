import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { toolSchemaSchema, type ToolSchema } from "./tool-schema.js";

export type McpLambdaTargetConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the Lambda function. This function is invoked by the gateway
   * to communicate with the target.
   */
  lambdaArn: string;
  /** Exactly one member is set. */
  toolSchema: ToolSchema;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcpLambdaTargetConfigurationSchema: Schema<McpLambdaTargetConfiguration> =
  s.object<McpLambdaTargetConfiguration>(
    {
      lambdaArn: s.string(),
      toolSchema: toolSchemaSchema,
    },
    { additionalProperties: s.json() },
  );
