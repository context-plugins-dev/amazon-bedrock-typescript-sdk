import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatInputImageSchema, type FormatInputImage } from "./format-input-image.js";

export type InputImage = {
  /** The format of the input image. Supported formats include png, gif, jpeg, and webp. */
  format: FormatInputImage;
  /** The base64-encoded image data for inline image content. Maximum size is 5MB. */
  inlineContent: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputImageSchema: Schema<InputImage> = s.object<InputImage>(
  {
    format: formatInputImageSchema,
    inlineContent: s.string(),
  },
  { additionalProperties: s.json() },
);
