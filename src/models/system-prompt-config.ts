import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  systemPromptConfigurationBundleSchema,
  type SystemPromptConfigurationBundle,
} from "./system-prompt-configuration-bundle.js";

/** Exactly one member is set. */
export type SystemPromptConfig = {
  /** The system prompt text provided inline. */
  text?: string;
  configurationBundle?: SystemPromptConfigurationBundle;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const systemPromptConfigSchema: Schema<SystemPromptConfig> = s.object<SystemPromptConfig>(
  {
    text: s.optional(s.string()),
    configurationBundle: s.optional(s.lazy(() => systemPromptConfigurationBundleSchema)),
  },
  { additionalProperties: s.json() },
);
