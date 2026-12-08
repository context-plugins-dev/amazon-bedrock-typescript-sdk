import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type ImageInputSource = {
  /**
   * The raw image bytes for the image. If you use an Amazon Web Services SDK, you don't need to
   * encode the image bytes in base64.
   */
  bytes?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageInputSourceSchema: Schema<ImageInputSource> = s.object<ImageInputSource>(
  {
    bytes: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
