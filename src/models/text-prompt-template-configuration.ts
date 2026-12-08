import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentCachePointBlockSchema,
  type BedrockAgentCachePointBlock,
} from "./bedrock-agent-cache-point-block.js";
import { promptInputVariableSchema, type PromptInputVariable } from "./prompt-input-variable.js";

export type TextPromptTemplateConfiguration = {
  /** The message for the prompt. */
  text: string;
  cachePoint?: BedrockAgentCachePointBlock;
  /** An array of the variables in the prompt template. */
  inputVariables?: PromptInputVariable[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const textPromptTemplateConfigurationSchema: Schema<TextPromptTemplateConfiguration> =
  s.object<TextPromptTemplateConfiguration>(
    {
      text: s.string(),
      cachePoint: s.optional(s.lazy(() => bedrockAgentCachePointBlockSchema)),
      inputVariables: s.optional(s.array(s.lazy(() => promptInputVariableSchema))),
    },
    { additionalProperties: s.json() },
  );
