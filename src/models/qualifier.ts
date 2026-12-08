import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Qualifier = {
  GroundingSource: "grounding_source",
  Query: "query",
  GuardContent: "guard_content",
} as const;
export type Qualifier = (typeof Qualifier)[keyof typeof Qualifier] | (string & {});

export const qualifierSchema: EnumSchema<Qualifier> = s.enumOf<Qualifier>(Qualifier);
