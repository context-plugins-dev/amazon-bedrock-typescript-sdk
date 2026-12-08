import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of override for the strategy configuration. */
export const TypeAmazonBedrockMemoriesApi = {
  SemanticOverride: "SEMANTIC_OVERRIDE",
  SummaryOverride: "SUMMARY_OVERRIDE",
  UserPreferenceOverride: "USER_PREFERENCE_OVERRIDE",
  SelfManaged: "SELF_MANAGED",
  EpisodicOverride: "EPISODIC_OVERRIDE",
} as const;
export type TypeAmazonBedrockMemoriesApi =
  | (typeof TypeAmazonBedrockMemoriesApi)[keyof typeof TypeAmazonBedrockMemoriesApi]
  | (string & {});

export const typeAmazonBedrockMemoriesApiSchema: EnumSchema<TypeAmazonBedrockMemoriesApi> =
  s.enumOf<TypeAmazonBedrockMemoriesApi>(TypeAmazonBedrockMemoriesApi);
