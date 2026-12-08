import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customizationsSupportedSchema, type CustomizationsSupported } from "./customizations-supported.js";
import {
  foundationModelLifecycleSchema,
  type FoundationModelLifecycle,
} from "./foundation-model-lifecycle.js";
import { inferenceTypesSupportedSchema, type InferenceTypesSupported } from "./inference-types-supported.js";
import { inputModalitySchema, type InputModality } from "./input-modality.js";
import { outputModalitySchema, type OutputModality } from "./output-modality.js";

export type FoundationModelSummary = {
  /** The Amazon Resource Name (ARN) of the foundation model. */
  modelArn: string;
  /** The model ID of the foundation model. */
  modelId: string;
  /** The name of the model. */
  modelName?: string;
  /** The model's provider name. */
  providerName?: string;
  /** The input modalities that the model supports. */
  inputModalities?: InputModality[];
  /** The output modalities that the model supports. */
  outputModalities?: OutputModality[];
  /** Indicates whether the model supports streaming. */
  responseStreamingSupported?: boolean;
  /** Whether the model supports fine-tuning or continual pre-training. */
  customizationsSupported?: CustomizationsSupported[];
  /** The inference types that the model supports. */
  inferenceTypesSupported?: InferenceTypesSupported[];
  modelLifecycle?: FoundationModelLifecycle;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const foundationModelSummarySchema: Schema<FoundationModelSummary> = s.object<FoundationModelSummary>(
  {
    modelArn: s.string(),
    modelId: s.string(),
    modelName: s.optional(s.string()),
    providerName: s.optional(s.string()),
    inputModalities: s.optional(s.array(s.lazy(() => inputModalitySchema))),
    outputModalities: s.optional(s.array(s.lazy(() => outputModalitySchema))),
    responseStreamingSupported: s.optional(s.boolean()),
    customizationsSupported: s.optional(s.array(s.lazy(() => customizationsSupportedSchema))),
    inferenceTypesSupported: s.optional(s.array(s.lazy(() => inferenceTypesSupportedSchema))),
    modelLifecycle: s.optional(s.lazy(() => foundationModelLifecycleSchema)),
  },
  { additionalProperties: s.json() },
);
