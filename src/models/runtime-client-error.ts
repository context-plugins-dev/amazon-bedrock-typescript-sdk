import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuntimeClientError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runtimeClientErrorSchema: Schema<RuntimeClientError> = s.object<RuntimeClientError>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
