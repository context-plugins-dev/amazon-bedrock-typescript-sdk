import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of a document, or its extension. */
export const FormatDocumentBlock = {
  Pdf: "pdf",
  Csv: "csv",
  Doc: "doc",
  Docx: "docx",
  Xls: "xls",
  Xlsx: "xlsx",
  Html: "html",
  Txt: "txt",
  Md: "md",
} as const;
export type FormatDocumentBlock =
  | (typeof FormatDocumentBlock)[keyof typeof FormatDocumentBlock]
  | (string & {});

export const formatDocumentBlockSchema: EnumSchema<FormatDocumentBlock> =
  s.enumOf<FormatDocumentBlock>(FormatDocumentBlock);
