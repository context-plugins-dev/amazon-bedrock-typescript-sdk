import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorBlockSchema, type ErrorBlock } from "./error-block.js";
import { formatImageBlockSchema, type FormatImageBlock } from "./format-image-block.js";
import { imageSourceSchema, type ImageSource } from "./image-source.js";

export type ImageBlock = {
  /** The format of the image. */
  format: FormatImageBlock;
  /** Exactly one member is set. */
  source: ImageSource;
  error?: ErrorBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageBlockSchema: Schema<ImageBlock> = s.object<ImageBlock>(
  {
    format: formatImageBlockSchema,
    source: imageSourceSchema,
    error: s.optional(s.lazy(() => errorBlockSchema)),
  },
  { additionalProperties: s.json() },
);
