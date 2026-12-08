import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InputModality = {
  Text: "TEXT",
  Image: "IMAGE",
  Embedding: "EMBEDDING",
} as const;
export type InputModality = (typeof InputModality)[keyof typeof InputModality] | (string & {});

export const inputModalitySchema: EnumSchema<InputModality> = s.enumOf<InputModality>(InputModality);
