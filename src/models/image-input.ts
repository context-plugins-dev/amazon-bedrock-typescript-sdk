import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatSchema, type Format } from "./format.js";
import { imageInputSourceSchema, type ImageInputSource } from "./image-input-source.js";

export type ImageInput = {
  /** The type of image in the result. */
  format: Format;
  /** Exactly one member is set. */
  source: ImageInputSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageInputSchema: Schema<ImageInput> = s.object<ImageInput>(
  {
    format: formatSchema,
    source: imageInputSourceSchema,
  },
  { additionalProperties: s.json() },
);
