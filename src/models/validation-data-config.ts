import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { validatorSchema, type Validator } from "./validator.js";

export type ValidationDataConfig = {
  /** Information about the validators. */
  validators: Validator[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationDataConfigSchema: Schema<ValidationDataConfig> = s.object<ValidationDataConfig>(
  {
    validators: s.array(s.lazy(() => validatorSchema)),
  },
  { additionalProperties: s.json() },
);
