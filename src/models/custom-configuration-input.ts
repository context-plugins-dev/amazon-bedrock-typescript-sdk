import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  episodicOverrideConfigurationInputSchema,
  type EpisodicOverrideConfigurationInput,
} from "./episodic-override-configuration-input.js";
import {
  selfManagedConfigurationInputSchema,
  type SelfManagedConfigurationInput,
} from "./self-managed-configuration-input.js";
import {
  semanticOverrideConfigurationInputSchema,
  type SemanticOverrideConfigurationInput,
} from "./semantic-override-configuration-input.js";
import {
  summaryOverrideConfigurationInputSchema,
  type SummaryOverrideConfigurationInput,
} from "./summary-override-configuration-input.js";
import {
  userPreferenceOverrideConfigurationInputSchema,
  type UserPreferenceOverrideConfigurationInput,
} from "./user-preference-override-configuration-input.js";

/** Exactly one member is set. */
export type CustomConfigurationInput = {
  semanticOverride?: SemanticOverrideConfigurationInput;
  summaryOverride?: SummaryOverrideConfigurationInput;
  userPreferenceOverride?: UserPreferenceOverrideConfigurationInput;
  episodicOverride?: EpisodicOverrideConfigurationInput;
  selfManagedConfiguration?: SelfManagedConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customConfigurationInputSchema: Schema<CustomConfigurationInput> =
  s.object<CustomConfigurationInput>(
    {
      semanticOverride: s.optional(s.lazy(() => semanticOverrideConfigurationInputSchema)),
      summaryOverride: s.optional(s.lazy(() => summaryOverrideConfigurationInputSchema)),
      userPreferenceOverride: s.optional(s.lazy(() => userPreferenceOverrideConfigurationInputSchema)),
      episodicOverride: s.optional(s.lazy(() => episodicOverrideConfigurationInputSchema)),
      selfManagedConfiguration: s.optional(s.lazy(() => selfManagedConfigurationInputSchema)),
    },
    { additionalProperties: s.json() },
  );
