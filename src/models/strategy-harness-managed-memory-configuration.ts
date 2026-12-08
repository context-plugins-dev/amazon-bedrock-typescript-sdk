import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StrategyHarnessManagedMemoryConfiguration = {
  Semantic: "SEMANTIC",
  Summarization: "SUMMARIZATION",
  UserPreference: "USER_PREFERENCE",
  Episodic: "EPISODIC",
} as const;
export type StrategyHarnessManagedMemoryConfiguration =
  | (typeof StrategyHarnessManagedMemoryConfiguration)[keyof typeof StrategyHarnessManagedMemoryConfiguration]
  | (string & {});

export const strategyHarnessManagedMemoryConfigurationSchema: EnumSchema<StrategyHarnessManagedMemoryConfiguration> =
  s.enumOf<StrategyHarnessManagedMemoryConfiguration>(StrategyHarnessManagedMemoryConfiguration);
