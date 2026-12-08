import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ByOutputModality = {
  Text: "TEXT",
  Image: "IMAGE",
  Embedding: "EMBEDDING",
} as const;
export type ByOutputModality = (typeof ByOutputModality)[keyof typeof ByOutputModality] | (string & {});

export const byOutputModalitySchema: EnumSchema<ByOutputModality> =
  s.enumOf<ByOutputModality>(ByOutputModality);
