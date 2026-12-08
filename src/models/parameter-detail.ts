import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type ParameterDetail = {
  /**
   * A description of the parameter. Helps the foundation model determine how to elicit the
   * parameters from the user.
   */
  description?: string;
  /** The data type of the parameter. */
  type: Type;
  /**
   * Whether the parameter is required for the agent to complete the function for action group
   * invocation.
   */
  required?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterDetailSchema: Schema<ParameterDetail> = s.object<ParameterDetail>(
  {
    description: s.optional(s.string()),
    type: typeSchema,
    required: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
