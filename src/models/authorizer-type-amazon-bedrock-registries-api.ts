import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of authorizer used by the registry. This controls the authorization method for the
 * Search and Invoke APIs used by consumers. CUSTOM_JWT - Authorize with a bearer token. AWS_IAM -
 * Authorize with your Amazon Web Services IAM credentials.
 */
export const AuthorizerTypeAmazonBedrockRegistriesApi = {
  CustomJwt: "CUSTOM_JWT",
  AwsIam: "AWS_IAM",
} as const;
export type AuthorizerTypeAmazonBedrockRegistriesApi =
  | (typeof AuthorizerTypeAmazonBedrockRegistriesApi)[keyof typeof AuthorizerTypeAmazonBedrockRegistriesApi]
  | (string & {});

export const authorizerTypeAmazonBedrockRegistriesApiSchema: EnumSchema<AuthorizerTypeAmazonBedrockRegistriesApi> =
  s.enumOf<AuthorizerTypeAmazonBedrockRegistriesApi>(AuthorizerTypeAmazonBedrockRegistriesApi);
