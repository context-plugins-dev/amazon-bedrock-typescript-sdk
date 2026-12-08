import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FunctionParameter = {
  /** The name of the parameter. */
  name?: string;
  /** The data type of the parameter. */
  type?: string;
  /** The value of the parameter. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const functionParameterSchema: Schema<FunctionParameter> = s.object<FunctionParameter>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
