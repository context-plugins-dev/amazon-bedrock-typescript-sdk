import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customControlAmazonBedrockAgentsApiSchema,
  type CustomControlAmazonBedrockAgentsApi,
} from "./custom-control-amazon-bedrock-agents-api.js";

/** Exactly one member is set. */
export type BedrockAgentRuntimeActionGroupExecutor = {
  /**
   * The Amazon Resource Name (ARN) of the Lambda function containing the business logic that is
   * carried out upon invoking the action.
   */
  lambda?: string;
  /**
   * To return the action group invocation results directly in the InvokeInlineAgent response,
   * specify RETURN_CONTROL.
   */
  customControl?: CustomControlAmazonBedrockAgentsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeActionGroupExecutorSchema: Schema<BedrockAgentRuntimeActionGroupExecutor> =
  s.object<BedrockAgentRuntimeActionGroupExecutor>(
    {
      lambda: s.optional(s.string()),
      customControl: s.optional(s.lazy(() => customControlAmazonBedrockAgentsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
