import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TooManyTagsExceptionError = {
  message?: string;
  /** The name of the resource with too many tags. */
  resourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tooManyTagsExceptionErrorSchema: Schema<TooManyTagsExceptionError> =
  s.object<TooManyTagsExceptionError>(
    {
      message: s.optional(s.string()),
      resourceName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
