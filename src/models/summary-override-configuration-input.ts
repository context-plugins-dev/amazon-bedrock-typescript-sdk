import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  summaryOverrideConsolidationConfigurationInputSchema,
  type SummaryOverrideConsolidationConfigurationInput,
} from "./summary-override-consolidation-configuration-input.js";

export type SummaryOverrideConfigurationInput = {
  consolidation?: SummaryOverrideConsolidationConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const summaryOverrideConfigurationInputSchema: Schema<SummaryOverrideConfigurationInput> =
  s.object<SummaryOverrideConfigurationInput>(
    {
      consolidation: s.optional(s.lazy(() => summaryOverrideConsolidationConfigurationInputSchema)),
    },
    { additionalProperties: s.json() },
  );
