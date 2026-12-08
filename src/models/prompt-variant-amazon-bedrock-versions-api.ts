import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { promptGenAiResourceSchema, type PromptGenAiResource } from "./prompt-gen-ai-resource.js";
import {
  promptInferenceConfigurationSchema,
  type PromptInferenceConfiguration,
} from "./prompt-inference-configuration.js";
import { promptMetadataEntrySchema, type PromptMetadataEntry } from "./prompt-metadata-entry.js";
import {
  promptTemplateConfigurationSchema,
  type PromptTemplateConfiguration,
} from "./prompt-template-configuration.js";
import {
  templateTypePromptVariantSchema,
  type TemplateTypePromptVariant,
} from "./template-type-prompt-variant.js";

export type PromptVariantAmazonBedrockVersionsApi = {
  /** The name of the prompt variant. */
  name: string;
  /** The type of prompt template to use. */
  templateType: TemplateTypePromptVariant;
  /** Exactly one member is set. */
  templateConfiguration: PromptTemplateConfiguration;
  /**
   * The unique identifier of the model or inference profile with which to run inference on the
   * prompt.
   */
  modelId?: string;
  /** Exactly one member is set. */
  inferenceConfiguration?: PromptInferenceConfiguration;
  /**
   * An array of objects, each containing a key-value pair that defines a metadata tag and value to
   * attach to a prompt variant.
   */
  metadata?: PromptMetadataEntry[];
  /**
   * Contains model-specific inference configurations that aren't in the inferenceConfiguration
   * field. To see model-specific inference parameters, see Inference request parameters and
   * response fields for foundation models.
   */
  additionalModelRequestFields?: Record<string, unknown>;
  /** Exactly one member is set. */
  genAiResource?: PromptGenAiResource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptVariantAmazonBedrockVersionsApiSchema: Schema<PromptVariantAmazonBedrockVersionsApi> =
  s.object<PromptVariantAmazonBedrockVersionsApi>(
    {
      name: s.string(),
      templateType: templateTypePromptVariantSchema,
      templateConfiguration: promptTemplateConfigurationSchema,
      modelId: s.optional(s.string()),
      inferenceConfiguration: s.optional(s.lazy(() => promptInferenceConfigurationSchema)),
      metadata: s.optional(s.array(s.lazy(() => promptMetadataEntrySchema))),
      additionalModelRequestFields: s.optional(s.record(s.string(), s.unknown())),
      genAiResource: s.optional(s.lazy(() => promptGenAiResourceSchema)),
    },
    { additionalProperties: s.json() },
  );
