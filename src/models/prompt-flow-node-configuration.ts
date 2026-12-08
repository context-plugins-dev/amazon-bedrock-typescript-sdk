import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentGuardrailConfigurationSchema,
  type BedrockAgentGuardrailConfiguration,
} from "./bedrock-agent-guardrail-configuration.js";
import {
  promptFlowNodeSourceConfigurationSchema,
  type PromptFlowNodeSourceConfiguration,
} from "./prompt-flow-node-source-configuration.js";

export type PromptFlowNodeConfiguration = {
  /** Exactly one member is set. */
  sourceConfiguration: PromptFlowNodeSourceConfiguration;
  guardrailConfiguration?: BedrockAgentGuardrailConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptFlowNodeConfigurationSchema: Schema<PromptFlowNodeConfiguration> =
  s.object<PromptFlowNodeConfiguration>(
    {
      sourceConfiguration: promptFlowNodeSourceConfigurationSchema,
      guardrailConfiguration: s.optional(s.lazy(() => bedrockAgentGuardrailConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
