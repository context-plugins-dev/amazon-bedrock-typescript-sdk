import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessTruncationStrategyConfigurationSchema,
  type HarnessTruncationStrategyConfiguration,
} from "./harness-truncation-strategy-configuration.js";
import { strategySchema, type Strategy } from "./strategy.js";

export type HarnessTruncationConfiguration = {
  /** The truncation strategy to use. */
  strategy: Strategy;
  /** Exactly one member is set. */
  config?: HarnessTruncationStrategyConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessTruncationConfigurationSchema: Schema<HarnessTruncationConfiguration> =
  s.object<HarnessTruncationConfiguration>(
    {
      strategy: strategySchema,
      config: s.optional(s.lazy(() => harnessTruncationStrategyConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
