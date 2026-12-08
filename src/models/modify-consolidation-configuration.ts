import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customConsolidationConfigurationInputSchema,
  type CustomConsolidationConfigurationInput,
} from "./custom-consolidation-configuration-input.js";

/** Exactly one member is set. */
export type ModifyConsolidationConfiguration = {
  /** Exactly one member is set. */
  customConsolidationConfiguration?: CustomConsolidationConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyConsolidationConfigurationSchema: Schema<ModifyConsolidationConfiguration> =
  s.object<ModifyConsolidationConfiguration>(
    {
      customConsolidationConfiguration: s.optional(s.lazy(() => customConsolidationConfigurationInputSchema)),
    },
    { additionalProperties: s.json() },
  );
