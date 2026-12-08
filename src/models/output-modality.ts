import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OutputModality = {
  Text: "TEXT",
  Image: "IMAGE",
  Embedding: "EMBEDDING",
} as const;
export type OutputModality = (typeof OutputModality)[keyof typeof OutputModality] | (string & {});

export const outputModalitySchema: EnumSchema<OutputModality> = s.enumOf<OutputModality>(OutputModality);
