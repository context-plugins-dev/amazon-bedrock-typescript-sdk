import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  semanticOverrideConsolidationConfigurationInputSchema,
  type SemanticOverrideConsolidationConfigurationInput,
} from "./semantic-override-consolidation-configuration-input.js";
import {
  semanticOverrideExtractionConfigurationInputSchema,
  type SemanticOverrideExtractionConfigurationInput,
} from "./semantic-override-extraction-configuration-input.js";

export type SemanticOverrideConfigurationInput = {
  extraction?: SemanticOverrideExtractionConfigurationInput;
  consolidation?: SemanticOverrideConsolidationConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const semanticOverrideConfigurationInputSchema: Schema<SemanticOverrideConfigurationInput> =
  s.object<SemanticOverrideConfigurationInput>(
    {
      extraction: s.optional(s.lazy(() => semanticOverrideExtractionConfigurationInputSchema)),
      consolidation: s.optional(s.lazy(() => semanticOverrideConsolidationConfigurationInputSchema)),
    },
    { additionalProperties: s.json() },
  );
