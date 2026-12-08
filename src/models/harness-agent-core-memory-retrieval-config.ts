import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessAgentCoreMemoryRetrievalConfig = {
  /** The maximum number of memory entries to retrieve. */
  topK?: number;
  /** The minimum relevance score for retrieved memories. */
  relevanceScore?: number;
  /** The ID of the retrieval strategy to use. */
  strategyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessAgentCoreMemoryRetrievalConfigSchema: Schema<HarnessAgentCoreMemoryRetrievalConfig> =
  s.object<HarnessAgentCoreMemoryRetrievalConfig>(
    {
      topK: s.optional(s.int()),
      relevanceScore: s.optional(s.float64()),
      strategyId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
