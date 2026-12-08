import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of authorizer for the created payment manager. */
export const AuthorizerTypeAmazonBedrockPaymentsApi = {
  CustomJwt: "CUSTOM_JWT",
  AwsIam: "AWS_IAM",
} as const;
export type AuthorizerTypeAmazonBedrockPaymentsApi =
  | (typeof AuthorizerTypeAmazonBedrockPaymentsApi)[keyof typeof AuthorizerTypeAmazonBedrockPaymentsApi]
  | (string & {});

export const authorizerTypeAmazonBedrockPaymentsApiSchema: EnumSchema<AuthorizerTypeAmazonBedrockPaymentsApi> =
  s.enumOf<AuthorizerTypeAmazonBedrockPaymentsApi>(AuthorizerTypeAmazonBedrockPaymentsApi);
