import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockRuntimeInferenceConfigurationSchema,
  type BedrockRuntimeInferenceConfiguration,
} from "./bedrock-runtime-inference-configuration.js";
import {
  bedrockRuntimePerformanceConfigurationSchema,
  type BedrockRuntimePerformanceConfiguration,
} from "./bedrock-runtime-performance-configuration.js";
import {
  guardrailStreamConfigurationSchema,
  type GuardrailStreamConfiguration,
} from "./guardrail-stream-configuration.js";
import { messageSchema, type Message } from "./message.js";
import { outputConfigSchema, type OutputConfig } from "./output-config.js";
import { promptVariableValuesSchema, type PromptVariableValues } from "./prompt-variable-values.js";
import { serviceTierSchema, type ServiceTier } from "./service-tier.js";
import { systemContentBlockSchema, type SystemContentBlock } from "./system-content-block.js";
import { toolConfigurationSchema, type ToolConfiguration } from "./tool-configuration.js";

export type ModelConverseStreamRequest = {
  /** The messages that you want to send to the model. */
  messages?: Message[];
  /**
   * A prompt that provides instructions or context to the model about the task it should perform,
   * or the persona it should adopt during the conversation.
   */
  system?: SystemContentBlock[];
  inferenceConfig?: BedrockRuntimeInferenceConfiguration;
  toolConfig?: ToolConfiguration;
  guardrailConfig?: GuardrailStreamConfiguration;
  /**
   * Additional inference parameters that the model supports, beyond the base set of inference
   * parameters that Converse and ConverseStream support in the inferenceConfig field. For more
   * information, see Model parameters.
   */
  additionalModelRequestFields?: Record<string, unknown>;
  /**
   * Contains a map of variables in a prompt from Prompt management to objects containing the values
   * to fill in for them when running model invocation. This field is ignored if you don't specify a
   * prompt resource in the modelId field.
   */
  promptVariables?: Record<string, PromptVariableValues>;
  /**
   * Additional model parameters field paths to return in the response. Converse and ConverseStream
   * return the requested fields as a JSON Pointer object in the additionalModelResponseFields
   * field. The following is example JSON for additionalModelResponseFieldPaths. [ "/stop_sequence"
   * ] For information about the JSON Pointer syntax, see the Internet Engineering Task Force (IETF)
   * documentation. Converse and ConverseStream reject an empty JSON Pointer or incorrectly
   * structured JSON Pointer with a 400 error code. if the JSON Pointer is valid, but the requested
   * field is not in the model response, it is
   */
  additionalModelResponseFieldPaths?: string[];
  /** Key-value pairs that you can use to filter invocation logs. */
  requestMetadata?: Record<string, string>;
  performanceConfig?: BedrockRuntimePerformanceConfiguration;
  serviceTier?: ServiceTier;
  outputConfig?: OutputConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelConverseStreamRequestSchema: Schema<ModelConverseStreamRequest> =
  s.object<ModelConverseStreamRequest>(
    {
      messages: s.optional(s.array(s.lazy(() => messageSchema))),
      system: s.optional(s.array(s.lazy(() => systemContentBlockSchema))),
      inferenceConfig: s.optional(s.lazy(() => bedrockRuntimeInferenceConfigurationSchema)),
      toolConfig: s.optional(s.lazy(() => toolConfigurationSchema)),
      guardrailConfig: s.optional(s.lazy(() => guardrailStreamConfigurationSchema)),
      additionalModelRequestFields: s.optional(s.record(s.string(), s.unknown())),
      promptVariables: s.optional(
        s.record(
          s.string(),
          s.lazy(() => promptVariableValuesSchema),
        ),
      ),
      additionalModelResponseFieldPaths: s.optional(s.array(s.string())),
      requestMetadata: s.optional(s.record(s.string(), s.string())),
      performanceConfig: s.optional(s.lazy(() => bedrockRuntimePerformanceConfigurationSchema)),
      serviceTier: s.optional(s.lazy(() => serviceTierSchema)),
      outputConfig: s.optional(s.lazy(() => outputConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
