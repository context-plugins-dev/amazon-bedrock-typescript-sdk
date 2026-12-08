import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of authorizer to use for the registry. This controls the authorization method for the
 * Search and Invoke APIs used by consumers, and does not affect the standard CRUDL APIs for
 * registry and registry record management used by administrators. CUSTOM_JWT - Authorize with a
 * bearer token. AWS_IAM - Authorize with your Amazon Web Services IAM credentials.
 */
export const AuthorizerTypeRegistriesRequest = {
  CustomJwt: "CUSTOM_JWT",
  AwsIam: "AWS_IAM",
} as const;
export type AuthorizerTypeRegistriesRequest =
  | (typeof AuthorizerTypeRegistriesRequest)[keyof typeof AuthorizerTypeRegistriesRequest]
  | (string & {});

export const authorizerTypeRegistriesRequestSchema: EnumSchema<AuthorizerTypeRegistriesRequest> =
  s.enumOf<AuthorizerTypeRegistriesRequest>(AuthorizerTypeRegistriesRequest);
