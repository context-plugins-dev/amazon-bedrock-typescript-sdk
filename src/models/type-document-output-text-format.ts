import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeDocumentOutputTextFormat = {
  PlainText: "PLAIN_TEXT",
  Markdown: "MARKDOWN",
  Html: "HTML",
  Csv: "CSV",
} as const;
export type TypeDocumentOutputTextFormat =
  | (typeof TypeDocumentOutputTextFormat)[keyof typeof TypeDocumentOutputTextFormat]
  | (string & {});

export const typeDocumentOutputTextFormatSchema: EnumSchema<TypeDocumentOutputTextFormat> =
  s.enumOf<TypeDocumentOutputTextFormat>(TypeDocumentOutputTextFormat);
