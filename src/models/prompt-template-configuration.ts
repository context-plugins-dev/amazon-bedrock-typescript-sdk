import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  chatPromptTemplateConfigurationSchema,
  type ChatPromptTemplateConfiguration,
} from "./chat-prompt-template-configuration.js";
import {
  textPromptTemplateConfigurationSchema,
  type TextPromptTemplateConfiguration,
} from "./text-prompt-template-configuration.js";

/** Exactly one member is set. */
export type PromptTemplateConfiguration = {
  text?: TextPromptTemplateConfiguration;
  chat?: ChatPromptTemplateConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptTemplateConfigurationSchema: Schema<PromptTemplateConfiguration> =
  s.object<PromptTemplateConfiguration>(
    {
      text: s.optional(s.lazy(() => textPromptTemplateConfigurationSchema)),
      chat: s.optional(s.lazy(() => chatPromptTemplateConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
