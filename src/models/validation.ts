import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { numberValidationSchema, type NumberValidation } from "./number-validation.js";
import { stringListValidationSchema, type StringListValidation } from "./string-list-validation.js";
import { stringValidationSchema, type StringValidation } from "./string-validation.js";

/** Exactly one member is set. */
export type Validation = {
  stringValidation?: StringValidation;
  stringListValidation?: StringListValidation;
  numberValidation?: NumberValidation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationSchema: Schema<Validation> = s.object<Validation>(
  {
    stringValidation: s.optional(s.lazy(() => stringValidationSchema)),
    stringListValidation: s.optional(s.lazy(() => stringListValidationSchema)),
    numberValidation: s.optional(s.lazy(() => numberValidationSchema)),
  },
  { additionalProperties: s.json() },
);
