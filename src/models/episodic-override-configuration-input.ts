import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  episodicOverrideConsolidationConfigurationInputSchema,
  type EpisodicOverrideConsolidationConfigurationInput,
} from "./episodic-override-consolidation-configuration-input.js";
import {
  episodicOverrideExtractionConfigurationInputSchema,
  type EpisodicOverrideExtractionConfigurationInput,
} from "./episodic-override-extraction-configuration-input.js";
import {
  episodicOverrideReflectionConfigurationInputSchema,
  type EpisodicOverrideReflectionConfigurationInput,
} from "./episodic-override-reflection-configuration-input.js";

export type EpisodicOverrideConfigurationInput = {
  extraction?: EpisodicOverrideExtractionConfigurationInput;
  consolidation?: EpisodicOverrideConsolidationConfigurationInput;
  reflection?: EpisodicOverrideReflectionConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const episodicOverrideConfigurationInputSchema: Schema<EpisodicOverrideConfigurationInput> =
  s.object<EpisodicOverrideConfigurationInput>(
    {
      extraction: s.optional(s.lazy(() => episodicOverrideExtractionConfigurationInputSchema)),
      consolidation: s.optional(s.lazy(() => episodicOverrideConsolidationConfigurationInputSchema)),
      reflection: s.optional(s.lazy(() => episodicOverrideReflectionConfigurationInputSchema)),
    },
    { additionalProperties: s.json() },
  );
