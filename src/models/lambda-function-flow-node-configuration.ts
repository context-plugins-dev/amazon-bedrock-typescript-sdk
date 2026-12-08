import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LambdaFunctionFlowNodeConfiguration = {
  /** The Amazon Resource Name (ARN) of the Lambda function to invoke. */
  lambdaArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaFunctionFlowNodeConfigurationSchema: Schema<LambdaFunctionFlowNodeConfiguration> =
  s.object<LambdaFunctionFlowNodeConfiguration>(
    {
      lambdaArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
