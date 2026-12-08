import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The behavior when the Lambda function times out, returns an error, or returns an invalid
 * response. The default is DENY.
 */
export const FailureModeAmazonBedrockHarnessesApi = {
  Allow: "allow",
  Deny: "deny",
} as const;
export type FailureModeAmazonBedrockHarnessesApi =
  | (typeof FailureModeAmazonBedrockHarnessesApi)[keyof typeof FailureModeAmazonBedrockHarnessesApi]
  | (string & {});

export const failureModeAmazonBedrockHarnessesApiSchema: EnumSchema<FailureModeAmazonBedrockHarnessesApi> =
  s.enumOf<FailureModeAmazonBedrockHarnessesApi>(FailureModeAmazonBedrockHarnessesApi);
