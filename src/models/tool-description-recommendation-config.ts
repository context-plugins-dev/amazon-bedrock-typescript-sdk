import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentTracesConfigSchema, type AgentTracesConfig } from "./agent-traces-config.js";
import { toolDescriptionSourceSchema, type ToolDescriptionSource } from "./tool-description-source.js";

export type ToolDescriptionRecommendationConfig = {
  /** Exactly one member is set. */
  toolDescription: ToolDescriptionSource;
  /** Exactly one member is set. */
  agentTraces: AgentTracesConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolDescriptionRecommendationConfigSchema: Schema<ToolDescriptionRecommendationConfig> =
  s.object<ToolDescriptionRecommendationConfig>(
    {
      toolDescription: toolDescriptionSourceSchema,
      agentTraces: agentTracesConfigSchema,
    },
    { additionalProperties: s.json() },
  );
