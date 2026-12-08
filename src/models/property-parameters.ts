import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterSchema, type Parameter } from "./parameter.js";

export type PropertyParameters = {
  /** A list of parameters in the request body. */
  properties?: Parameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyParametersSchema: Schema<PropertyParameters> = s.object<PropertyParameters>(
  {
    properties: s.optional(s.array(s.lazy(() => parameterSchema))),
  },
  { additionalProperties: s.json() },
);
