import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the memory strategy. */
export const TypeMemoryStrategy = {
  Semantic: "SEMANTIC",
  Summarization: "SUMMARIZATION",
  UserPreference: "USER_PREFERENCE",
  Custom: "CUSTOM",
  Episodic: "EPISODIC",
} as const;
export type TypeMemoryStrategy = (typeof TypeMemoryStrategy)[keyof typeof TypeMemoryStrategy] | (string & {});

export const typeMemoryStrategySchema: EnumSchema<TypeMemoryStrategy> =
  s.enumOf<TypeMemoryStrategy>(TypeMemoryStrategy);
