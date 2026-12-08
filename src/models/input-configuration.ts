import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inlinePayloadSchema, type InlinePayload } from "./inline-payload.js";
import { s3ObjectSchema, type S3Object } from "./s3-object.js";

export type InputConfiguration = {
  s3Object?: S3Object;
  /** Exactly one member is set. */
  inlinePayload?: InlinePayload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputConfigurationSchema: Schema<InputConfiguration> = s.object<InputConfiguration>(
  {
    s3Object: s.optional(s.lazy(() => s3ObjectSchema)),
    inlinePayload: s.optional(s.lazy(() => inlinePayloadSchema)),
  },
  { additionalProperties: s.json() },
);
