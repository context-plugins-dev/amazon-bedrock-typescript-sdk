import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { functionSchema, type Function } from "./function.js";

/** Exactly one member is set. */
export type FunctionSchema = {
  /** A list of functions that each define an action in the action group. */
  functions?: Function[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const functionSchemaSchema: Schema<FunctionSchema> = s.object<FunctionSchema>(
  {
    functions: s.optional(s.array(s.lazy(() => functionSchema))),
  },
  { additionalProperties: s.json() },
);
