import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  promptModelInferenceConfigurationSchema,
  type PromptModelInferenceConfiguration,
} from "./prompt-model-inference-configuration.js";

/** Exactly one member is set. */
export type PromptInferenceConfiguration = {
  text?: PromptModelInferenceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptInferenceConfigurationSchema: Schema<PromptInferenceConfiguration> =
  s.object<PromptInferenceConfiguration>(
    {
      text: s.optional(s.lazy(() => promptModelInferenceConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
