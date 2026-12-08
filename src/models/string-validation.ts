import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StringValidation = {
  /** Allowed values for this STRING field. */
  allowedValues: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stringValidationSchema: Schema<StringValidation> = s.object<StringValidation>(
  {
    allowedValues: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
