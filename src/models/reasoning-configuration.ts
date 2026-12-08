import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReasoningConfiguration = {
  /**
   * The level of reasoning effort the model applies when generating a response. For supported
   * values, see the model provider's documentation.
   */
  effort?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reasoningConfigurationSchema: Schema<ReasoningConfiguration> = s.object<ReasoningConfiguration>(
  {
    effort: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
