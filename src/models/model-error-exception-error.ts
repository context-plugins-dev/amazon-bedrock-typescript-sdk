import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModelErrorExceptionError = {
  message?: string;
  /** The original status code. */
  originalStatusCode?: number;
  /** The resource name. */
  resourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelErrorExceptionErrorSchema: Schema<ModelErrorExceptionError> =
  s.object<ModelErrorExceptionError>(
    {
      message: s.optional(s.string()),
      originalStatusCode: s.optional(s.int()),
      resourceName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
