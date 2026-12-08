import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StringListValidation = {
  /** Allowed values for items in this STRINGLIST field. */
  allowedValues?: string[];
  /** Maximum number of items in the string list. */
  maxItems?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stringListValidationSchema: Schema<StringListValidation> = s.object<StringListValidation>(
  {
    allowedValues: s.optional(s.array(s.string())),
    maxItems: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
