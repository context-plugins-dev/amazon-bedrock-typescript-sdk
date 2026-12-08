import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeInferenceConfigurationSchema,
  type BedrockAgentRuntimeInferenceConfiguration,
} from "./bedrock-agent-runtime-inference-configuration.js";
import {
  parserModeModelInvocationInputSchema,
  type ParserModeModelInvocationInput,
} from "./parser-mode-model-invocation-input.js";
import {
  promptCreationModeModelInvocationInputSchema,
  type PromptCreationModeModelInvocationInput,
} from "./prompt-creation-mode-model-invocation-input.js";
import {
  typeModelInvocationInputSchema,
  type TypeModelInvocationInput,
} from "./type-model-invocation-input.js";

export type ModelInvocationInput = {
  /** The unique identifier of the trace. */
  traceId?: string;
  /** The text that prompted the agent at this step. */
  text?: string;
  /** The step in the agent sequence. */
  type?: TypeModelInvocationInput;
  /**
   * The ARN of the Lambda function to use when parsing the raw foundation model output in parts of
   * the agent sequence.
   */
  overrideLambda?: string;
  /**
   * Specifies whether the default prompt template was OVERRIDDEN. If it was, the basePromptTemplate
   * that was set in the PromptOverrideConfiguration object when the agent was created or updated is
   * used instead.
   */
  promptCreationMode?: PromptCreationModeModelInvocationInput;
  inferenceConfiguration?: BedrockAgentRuntimeInferenceConfiguration;
  /**
   * Specifies whether to override the default parser Lambda function when parsing the raw
   * foundation model output in the part of the agent sequence defined by the promptType.
   */
  parserMode?: ParserModeModelInvocationInput;
  /** The identifier of a foundation model. */
  foundationModel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelInvocationInputSchema: Schema<ModelInvocationInput> = s.object<ModelInvocationInput>(
  {
    traceId: s.optional(s.string()),
    text: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeModelInvocationInputSchema)),
    overrideLambda: s.optional(s.string()),
    promptCreationMode: s.optional(s.lazy(() => promptCreationModeModelInvocationInputSchema)),
    inferenceConfiguration: s.optional(s.lazy(() => bedrockAgentRuntimeInferenceConfigurationSchema)),
    parserMode: s.optional(s.lazy(() => parserModeModelInvocationInputSchema)),
    foundationModel: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
