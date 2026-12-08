import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Validator = {
  /** The S3 URI where the validation data is stored. */
  s3Uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validatorSchema: Schema<Validator> = s.object<Validator>(
  {
    s3Uri: s.string(),
  },
  { additionalProperties: s.json() },
);
