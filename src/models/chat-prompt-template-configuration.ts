import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bedrockAgentMessageSchema, type BedrockAgentMessage } from "./bedrock-agent-message.js";
import {
  bedrockAgentSystemContentBlockSchema,
  type BedrockAgentSystemContentBlock,
} from "./bedrock-agent-system-content-block.js";
import {
  bedrockAgentToolConfigurationSchema,
  type BedrockAgentToolConfiguration,
} from "./bedrock-agent-tool-configuration.js";
import { promptInputVariableSchema, type PromptInputVariable } from "./prompt-input-variable.js";

export type ChatPromptTemplateConfiguration = {
  /** Contains messages in the chat for the prompt. */
  messages: BedrockAgentMessage[];
  /**
   * Contains system prompts to provide context to the model or to describe how it should behave.
   */
  system?: BedrockAgentSystemContentBlock[];
  /** An array of the variables in the prompt template. */
  inputVariables?: PromptInputVariable[];
  toolConfiguration?: BedrockAgentToolConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chatPromptTemplateConfigurationSchema: Schema<ChatPromptTemplateConfiguration> =
  s.object<ChatPromptTemplateConfiguration>(
    {
      messages: s.array(s.lazy(() => bedrockAgentMessageSchema)),
      system: s.optional(s.array(s.lazy(() => bedrockAgentSystemContentBlockSchema))),
      inputVariables: s.optional(s.array(s.lazy(() => promptInputVariableSchema))),
      toolConfiguration: s.optional(s.lazy(() => bedrockAgentToolConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
