import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failureModeAmazonBedrockHarnessesApiSchema,
  type FailureModeAmazonBedrockHarnessesApi,
} from "./failure-mode-amazon-bedrock-harnesses-api.js";

export type HarnessHookLambdaTarget = {
  /** The ARN of the Lambda function to invoke. */
  arn: string;
  /**
   * The maximum number of seconds to wait for the Lambda function response. The default is 60
   * seconds.
   */
  timeoutSeconds?: number;
  /**
   * The behavior when the Lambda function times out, returns an error, or returns an invalid
   * response. The default is DENY.
   */
  failureMode?: FailureModeAmazonBedrockHarnessesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessHookLambdaTargetSchema: Schema<HarnessHookLambdaTarget> =
  s.object<HarnessHookLambdaTarget>(
    {
      arn: s.string(),
      timeoutSeconds: s.optional(s.int()),
      failureMode: s.optional(s.lazy(() => failureModeAmazonBedrockHarnessesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
