import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lambdaTransformConfigurationSchema,
  type LambdaTransformConfiguration,
} from "./lambda-transform-configuration.js";

export type CustomTransformConfiguration = {
  lambda?: LambdaTransformConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customTransformConfigurationSchema: Schema<CustomTransformConfiguration> =
  s.object<CustomTransformConfiguration>(
    {
      lambda: s.optional(s.lazy(() => lambdaTransformConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
