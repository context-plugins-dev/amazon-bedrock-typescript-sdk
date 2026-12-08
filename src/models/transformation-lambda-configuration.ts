import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransformationLambdaConfiguration = {
  /** The function's ARN identifier. */
  lambdaArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transformationLambdaConfigurationSchema: Schema<TransformationLambdaConfiguration> =
  s.object<TransformationLambdaConfiguration>(
    {
      lambdaArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
