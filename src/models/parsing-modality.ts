import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to enable parsing of multimodal data, including both text and/or images. */
export const ParsingModality = {
  Multimodal: "MULTIMODAL",
} as const;
export type ParsingModality = (typeof ParsingModality)[keyof typeof ParsingModality] | (string & {});

export const parsingModalitySchema: EnumSchema<ParsingModality> = s.enumOf<ParsingModality>(ParsingModality);
