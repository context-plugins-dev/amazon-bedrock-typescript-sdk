import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeImageStandardGenerativeField = {
  ImageSummary: "IMAGE_SUMMARY",
  Iab: "IAB",
} as const;
export type TypeImageStandardGenerativeField =
  | (typeof TypeImageStandardGenerativeField)[keyof typeof TypeImageStandardGenerativeField]
  | (string & {});

export const typeImageStandardGenerativeFieldSchema: EnumSchema<TypeImageStandardGenerativeField> =
  s.enumOf<TypeImageStandardGenerativeField>(TypeImageStandardGenerativeField);
