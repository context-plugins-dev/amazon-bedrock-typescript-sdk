import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The content type of the source document (e.g., text/plain, application/pdf). */
export const DocumentContentType = {
  Pdf: "pdf",
  Txt: "txt",
} as const;
export type DocumentContentType =
  | (typeof DocumentContentType)[keyof typeof DocumentContentType]
  | (string & {});

export const documentContentTypeSchema: EnumSchema<DocumentContentType> =
  s.enumOf<DocumentContentType>(DocumentContentType);
