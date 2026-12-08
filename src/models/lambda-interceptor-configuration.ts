import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LambdaInterceptorConfiguration = {
  /** The arn of the lambda function to be invoked for the interceptor. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaInterceptorConfigurationSchema: Schema<LambdaInterceptorConfiguration> =
  s.object<LambdaInterceptorConfiguration>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
