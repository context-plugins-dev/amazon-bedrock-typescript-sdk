import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { promptConfigurationSchema, type PromptConfiguration } from "./prompt-configuration.js";

export type PromptOverrideConfiguration = {
  /**
   * Contains configurations to override a prompt template in one part of an agent sequence. For
   * more information, see Advanced prompts.
   */
  promptConfigurations: PromptConfiguration[];
  /**
   * The ARN of the Lambda function to use when parsing the raw foundation model output in parts of
   * the agent sequence. If you specify this field, at least one of the promptConfigurations must
   * contain a parserMode value that is set to OVERRIDDEN. For more information, see Parser Lambda
   * function in Amazon Bedrock Agents.
   */
  overrideLambda?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptOverrideConfigurationSchema: Schema<PromptOverrideConfiguration> =
  s.object<PromptOverrideConfiguration>(
    {
      promptConfigurations: s.array(s.lazy(() => promptConfigurationSchema)),
      overrideLambda: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
