import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DecryptionFailureError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const decryptionFailureErrorSchema: Schema<DecryptionFailureError> = s.object<DecryptionFailureError>(
  {
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
