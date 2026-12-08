import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { guardrailConfigurationSchema, type GuardrailConfiguration } from "./guardrail-configuration.js";
import { kbInferenceConfigSchema, type KbInferenceConfig } from "./kb-inference-config.js";
import { promptTemplateSchema, type PromptTemplate } from "./prompt-template.js";

export type GenerationConfiguration = {
  promptTemplate?: PromptTemplate;
  guardrailConfiguration?: GuardrailConfiguration;
  kbInferenceConfig?: KbInferenceConfig;
  /**
   * Additional model parameters and corresponding values not included in the textInferenceConfig
   * structure for a knowledge base. This allows you to provide custom model parameters specific to
   * the language model being used.
   */
  additionalModelRequestFields?: Record<string, Record<string, unknown>>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generationConfigurationSchema: Schema<GenerationConfiguration> =
  s.object<GenerationConfiguration>(
    {
      promptTemplate: s.optional(s.lazy(() => promptTemplateSchema)),
      guardrailConfiguration: s.optional(s.lazy(() => guardrailConfigurationSchema)),
      kbInferenceConfig: s.optional(s.lazy(() => kbInferenceConfigSchema)),
      additionalModelRequestFields: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
    },
    { additionalProperties: s.json() },
  );
