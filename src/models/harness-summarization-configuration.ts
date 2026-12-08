import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessSummarizationConfiguration = {
  /** The ratio of content to summarize. */
  summaryRatio?: number;
  /** The number of recent messages to preserve without summarization. */
  preserveRecentMessages?: number;
  /** The system prompt used for generating summaries. */
  summarizationSystemPrompt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessSummarizationConfigurationSchema: Schema<HarnessSummarizationConfiguration> =
  s.object<HarnessSummarizationConfiguration>(
    {
      summaryRatio: s.optional(s.float64()),
      preserveRecentMessages: s.optional(s.int()),
      summarizationSystemPrompt: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
