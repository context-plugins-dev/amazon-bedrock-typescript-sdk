import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeVideoStandardGenerativeField = {
  VideoSummary: "VIDEO_SUMMARY",
  Iab: "IAB",
  ChapterSummary: "CHAPTER_SUMMARY",
} as const;
export type TypeVideoStandardGenerativeField =
  | (typeof TypeVideoStandardGenerativeField)[keyof typeof TypeVideoStandardGenerativeField]
  | (string & {});

export const typeVideoStandardGenerativeFieldSchema: EnumSchema<TypeVideoStandardGenerativeField> =
  s.enumOf<TypeVideoStandardGenerativeField>(TypeVideoStandardGenerativeField);
