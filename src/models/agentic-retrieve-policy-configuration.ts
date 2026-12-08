import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveBedrockGuardrailConfigurationSchema,
  type AgenticRetrieveBedrockGuardrailConfiguration,
} from "./agentic-retrieve-bedrock-guardrail-configuration.js";

export type AgenticRetrievePolicyConfiguration = {
  bedrockGuardrailConfiguration?: AgenticRetrieveBedrockGuardrailConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrievePolicyConfigurationSchema: Schema<AgenticRetrievePolicyConfiguration> =
  s.object<AgenticRetrievePolicyConfiguration>(
    {
      bedrockGuardrailConfiguration: s.optional(
        s.lazy(() => agenticRetrieveBedrockGuardrailConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
