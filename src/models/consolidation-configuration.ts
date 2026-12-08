import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customConsolidationConfigurationSchema,
  type CustomConsolidationConfiguration,
} from "./custom-consolidation-configuration.js";

/** Exactly one member is set. */
export type ConsolidationConfiguration = {
  /** Exactly one member is set. */
  customConsolidationConfiguration?: CustomConsolidationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const consolidationConfigurationSchema: Schema<ConsolidationConfiguration> =
  s.object<ConsolidationConfiguration>(
    {
      customConsolidationConfiguration: s.optional(s.lazy(() => customConsolidationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
