import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatImageBlockStartSchema, type FormatImageBlockStart } from "./format-image-block-start.js";

export type ImageBlockStart = {
  /** The format of the image data that will be streamed in subsequent delta events. */
  format: FormatImageBlockStart;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageBlockStartSchema: Schema<ImageBlockStart> = s.object<ImageBlockStart>(
  {
    format: formatImageBlockStartSchema,
  },
  { additionalProperties: s.json() },
);
