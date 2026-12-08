import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NamespaceKeyValidation = {
  /** The allowed values for this namespace variable key. */
  allowedValues?: string[];
  /** A regex pattern that the namespace variable key-value must match. */
  regexPattern?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const namespaceKeyValidationSchema: Schema<NamespaceKeyValidation> = s.object<NamespaceKeyValidation>(
  {
    allowedValues: s.optional(s.array(s.string())),
    regexPattern: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
