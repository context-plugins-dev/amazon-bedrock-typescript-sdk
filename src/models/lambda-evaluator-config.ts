import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LambdaEvaluatorConfig = {
  /** The Amazon Resource Name (ARN) of the Lambda function that implements the evaluation logic. */
  lambdaArn: string;
  /**
   * The timeout in seconds for the Lambda function invocation. Defaults to 60. Must be between 1
   * and 300.
   */
  lambdaTimeoutInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaEvaluatorConfigSchema: Schema<LambdaEvaluatorConfig> = s.object<LambdaEvaluatorConfig>(
  {
    lambdaArn: s.string(),
    lambdaTimeoutInSeconds: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
