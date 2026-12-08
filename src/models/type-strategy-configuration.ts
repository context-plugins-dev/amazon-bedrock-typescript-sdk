import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of override for the strategy configuration. */
export const TypeStrategyConfiguration = {
  SemanticOverride: "SEMANTIC_OVERRIDE",
  SummaryOverride: "SUMMARY_OVERRIDE",
  UserPreferenceOverride: "USER_PREFERENCE_OVERRIDE",
  SelfManaged: "SELF_MANAGED",
  EpisodicOverride: "EPISODIC_OVERRIDE",
} as const;
export type TypeStrategyConfiguration =
  | (typeof TypeStrategyConfiguration)[keyof typeof TypeStrategyConfiguration]
  | (string & {});

export const typeStrategyConfigurationSchema: EnumSchema<TypeStrategyConfiguration> =
  s.enumOf<TypeStrategyConfiguration>(TypeStrategyConfiguration);
