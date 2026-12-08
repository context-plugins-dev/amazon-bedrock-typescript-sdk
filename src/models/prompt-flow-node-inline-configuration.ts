import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  promptInferenceConfigurationSchema,
  type PromptInferenceConfiguration,
} from "./prompt-inference-configuration.js";
import {
  promptTemplateConfigurationSchema,
  type PromptTemplateConfiguration,
} from "./prompt-template-configuration.js";
import { templateTypeSchema, type TemplateType } from "./template-type.js";

export type PromptFlowNodeInlineConfiguration = {
  /** The type of prompt template. */
  templateType: TemplateType;
  /** Exactly one member is set. */
  templateConfiguration: PromptTemplateConfiguration;
  /** The unique identifier of the model or inference profile to run inference with. */
  modelId: string;
  /** Exactly one member is set. */
  inferenceConfiguration?: PromptInferenceConfiguration;
  /** Additional fields to be included in the model request for the Prompt node. */
  additionalModelRequestFields?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptFlowNodeInlineConfigurationSchema: Schema<PromptFlowNodeInlineConfiguration> =
  s.object<PromptFlowNodeInlineConfiguration>(
    {
      templateType: templateTypeSchema,
      templateConfiguration: promptTemplateConfigurationSchema,
      modelId: s.string(),
      inferenceConfiguration: s.optional(s.lazy(() => promptInferenceConfigurationSchema)),
      additionalModelRequestFields: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
