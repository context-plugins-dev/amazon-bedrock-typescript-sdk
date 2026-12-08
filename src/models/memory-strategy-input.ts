import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customMemoryStrategyInputSchema,
  type CustomMemoryStrategyInput,
} from "./custom-memory-strategy-input.js";
import {
  episodicMemoryStrategyInputSchema,
  type EpisodicMemoryStrategyInput,
} from "./episodic-memory-strategy-input.js";
import {
  semanticMemoryStrategyInputSchema,
  type SemanticMemoryStrategyInput,
} from "./semantic-memory-strategy-input.js";
import {
  summaryMemoryStrategyInputSchema,
  type SummaryMemoryStrategyInput,
} from "./summary-memory-strategy-input.js";
import {
  userPreferenceMemoryStrategyInputSchema,
  type UserPreferenceMemoryStrategyInput,
} from "./user-preference-memory-strategy-input.js";

/** Exactly one member is set. */
export type MemoryStrategyInput = {
  semanticMemoryStrategy?: SemanticMemoryStrategyInput;
  summaryMemoryStrategy?: SummaryMemoryStrategyInput;
  userPreferenceMemoryStrategy?: UserPreferenceMemoryStrategyInput;
  customMemoryStrategy?: CustomMemoryStrategyInput;
  episodicMemoryStrategy?: EpisodicMemoryStrategyInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryStrategyInputSchema: Schema<MemoryStrategyInput> = s.object<MemoryStrategyInput>(
  {
    semanticMemoryStrategy: s.optional(s.lazy(() => semanticMemoryStrategyInputSchema)),
    summaryMemoryStrategy: s.optional(s.lazy(() => summaryMemoryStrategyInputSchema)),
    userPreferenceMemoryStrategy: s.optional(s.lazy(() => userPreferenceMemoryStrategyInputSchema)),
    customMemoryStrategy: s.optional(s.lazy(() => customMemoryStrategyInputSchema)),
    episodicMemoryStrategy: s.optional(s.lazy(() => episodicMemoryStrategyInputSchema)),
  },
  { additionalProperties: s.json() },
);
