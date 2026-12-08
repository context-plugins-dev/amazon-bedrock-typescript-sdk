import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transformationLambdaConfigurationSchema,
  type TransformationLambdaConfiguration,
} from "./transformation-lambda-configuration.js";

export type TransformationFunction = {
  transformationLambdaConfiguration: TransformationLambdaConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transformationFunctionSchema: Schema<TransformationFunction> = s.object<TransformationFunction>(
  {
    transformationLambdaConfiguration: transformationLambdaConfigurationSchema,
  },
  { additionalProperties: s.json() },
);
