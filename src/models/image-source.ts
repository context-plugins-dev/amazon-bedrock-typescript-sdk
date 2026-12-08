import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

/** Exactly one member is set. */
export type ImageSource = {
  /**
   * The raw image bytes for the image. If you use an AWS SDK, you don't need to encode the image
   * bytes in base64.
   */
  bytes?: string;
  s3Location?: S3Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageSourceSchema: Schema<ImageSource> = s.object<ImageSource>(
  {
    bytes: s.optional(s.string()),
    s3Location: s.optional(s.lazy(() => s3LocationSchema)),
  },
  { additionalProperties: s.json() },
);
