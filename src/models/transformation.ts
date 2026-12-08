import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transformationFunctionSchema, type TransformationFunction } from "./transformation-function.js";

export type Transformation = {
  transformationFunction: TransformationFunction;
  /** When the service applies the transformation. @default "POST_CHUNKING" */
  stepToApply?: "POST_CHUNKING";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transformationSchema: Schema<Transformation> = s.object<Transformation>(
  {
    transformationFunction: transformationFunctionSchema,
    stepToApply: s.defaulted(s.literal("POST_CHUNKING"), "POST_CHUNKING"),
  },
  { additionalProperties: s.json() },
);
