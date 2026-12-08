import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessSlidingWindowConfigurationSchema,
  type HarnessSlidingWindowConfiguration,
} from "./harness-sliding-window-configuration.js";
import {
  harnessSummarizationConfigurationSchema,
  type HarnessSummarizationConfiguration,
} from "./harness-summarization-configuration.js";

/** Exactly one member is set. */
export type HarnessTruncationStrategyConfiguration = {
  slidingWindow?: HarnessSlidingWindowConfiguration;
  summarization?: HarnessSummarizationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessTruncationStrategyConfigurationSchema: Schema<HarnessTruncationStrategyConfiguration> =
  s.object<HarnessTruncationStrategyConfiguration>(
    {
      slidingWindow: s.optional(s.lazy(() => harnessSlidingWindowConfigurationSchema)),
      summarization: s.optional(s.lazy(() => harnessSummarizationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
