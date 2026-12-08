import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LambdaTransformConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the Lambda function. This function is invoked by the gateway
   * to transform data.
   */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaTransformConfigurationSchema: Schema<LambdaTransformConfiguration> =
  s.object<LambdaTransformConfiguration>(
    {
      arn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
