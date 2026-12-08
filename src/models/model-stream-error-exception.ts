import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModelStreamErrorException = {
  message?: string;
  /** The original status code. */
  originalStatusCode?: number;
  /** The original message. */
  originalMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelStreamErrorExceptionSchema: Schema<ModelStreamErrorException> =
  s.object<ModelStreamErrorException>(
    {
      message: s.optional(s.string()),
      originalStatusCode: s.optional(s.int()),
      originalMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
