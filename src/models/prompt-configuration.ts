import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentInferenceConfigurationSchema,
  type BedrockAgentInferenceConfiguration,
} from "./bedrock-agent-inference-configuration.js";
import { parserModeSchema, type ParserMode } from "./parser-mode.js";
import { promptCreationModeSchema, type PromptCreationMode } from "./prompt-creation-mode.js";
import { promptStateSchema, type PromptState } from "./prompt-state.js";
import { promptTypeSchema, type PromptType } from "./prompt-type.js";

export type PromptConfiguration = {
  /** The step in the agent sequence that this prompt configuration applies to. */
  promptType?: PromptType;
  /**
   * Specifies whether to override the default prompt template for this promptType. Set this value
   * to OVERRIDDEN to use the prompt that you provide in the basePromptTemplate. If you leave it as
   * DEFAULT, the agent uses a default prompt template.
   */
  promptCreationMode?: PromptCreationMode;
  /**
   * Specifies whether to allow the agent to carry out the step specified in the promptType. If you
   * set this value to DISABLED, the agent skips that step. The default state for each promptType is
   * as follows. PRE_PROCESSING – DISABLED ORCHESTRATION – ENABLED
   * KNOWLEDGE_BASE_RESPONSE_GENERATION – ENABLED POST_PROCESSING – DISABLED
   */
  promptState?: PromptState;
  /**
   * Defines the prompt template with which to replace the default prompt template. You can use
   * placeholder variables in the base prompt template to customize the prompt. For more
   * information, see Prompt template placeholder variables. For more information, see Configure the
   * prompt templates.
   */
  basePromptTemplate?: string;
  inferenceConfiguration?: BedrockAgentInferenceConfiguration;
  /**
   * Specifies whether to override the default parser Lambda function when parsing the raw
   * foundation model output in the part of the agent sequence defined by the promptType. If you set
   * the field as OVERRIDDEN, the overrideLambda field in the PromptOverrideConfiguration must be
   * specified with the ARN of a Lambda function.
   */
  parserMode?: ParserMode;
  /** The agent's foundation model. */
  foundationModel?: string;
  /**
   * If the Converse or ConverseStream operations support the model, additionalModelRequestFields
   * contains additional inference parameters, beyond the base set of inference parameters in the
   * inferenceConfiguration field. For more information, see Inference request parameters and
   * response fields for foundation models in the Amazon Bedrock user guide.
   */
  additionalModelRequestFields?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptConfigurationSchema: Schema<PromptConfiguration> = s.object<PromptConfiguration>(
  {
    promptType: s.optional(s.lazy(() => promptTypeSchema)),
    promptCreationMode: s.optional(s.lazy(() => promptCreationModeSchema)),
    promptState: s.optional(s.lazy(() => promptStateSchema)),
    basePromptTemplate: s.optional(s.string()),
    inferenceConfiguration: s.optional(s.lazy(() => bedrockAgentInferenceConfigurationSchema)),
    parserMode: s.optional(s.lazy(() => parserModeSchema)),
    foundationModel: s.optional(s.string()),
    additionalModelRequestFields: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
