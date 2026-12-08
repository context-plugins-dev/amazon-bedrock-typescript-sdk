import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { llmExtractionConfigSchema, type LlmExtractionConfig } from "./llm-extraction-config.js";

/** Exactly one member is set. */
export type BedrockAgentcoreControlExtractionConfig = {
  llmExtractionConfig?: LlmExtractionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlExtractionConfigSchema: Schema<BedrockAgentcoreControlExtractionConfig> =
  s.object<BedrockAgentcoreControlExtractionConfig>(
    {
      llmExtractionConfig: s.optional(s.lazy(() => llmExtractionConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
