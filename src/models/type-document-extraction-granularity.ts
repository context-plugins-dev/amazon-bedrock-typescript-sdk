import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeDocumentExtractionGranularity = {
  Document: "DOCUMENT",
  Page: "PAGE",
  Element: "ELEMENT",
  Word: "WORD",
  Line: "LINE",
} as const;
export type TypeDocumentExtractionGranularity =
  | (typeof TypeDocumentExtractionGranularity)[keyof typeof TypeDocumentExtractionGranularity]
  | (string & {});

export const typeDocumentExtractionGranularitySchema: EnumSchema<TypeDocumentExtractionGranularity> =
  s.enumOf<TypeDocumentExtractionGranularity>(TypeDocumentExtractionGranularity);
