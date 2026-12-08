import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Detected semantic modality */
export const SemanticModality = {
  Document: "DOCUMENT",
  Image: "IMAGE",
  Audio: "AUDIO",
  Video: "VIDEO",
} as const;
export type SemanticModality = (typeof SemanticModality)[keyof typeof SemanticModality] | (string & {});

export const semanticModalitySchema: EnumSchema<SemanticModality> =
  s.enumOf<SemanticModality>(SemanticModality);
