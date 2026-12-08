import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LambdaGraderConfig = {
  /**
   * ARN of the AWS Lambda function that will evaluate model responses and return reward scores for
   * RFT training.
   */
  lambdaArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaGraderConfigSchema: Schema<LambdaGraderConfig> = s.object<LambdaGraderConfig>(
  {
    lambdaArn: s.string(),
  },
  { additionalProperties: s.json() },
);
