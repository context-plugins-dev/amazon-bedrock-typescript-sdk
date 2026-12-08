import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of authorizer to use for the gateway. CUSTOM_JWT - Authorize with a bearer token.
 * AWS_IAM - Authorize with your Amazon Web Services IAM credentials. NONE - No authorization
 */
export const AuthorizerTypeGatewaysRequest = {
  CustomJwt: "CUSTOM_JWT",
  AwsIam: "AWS_IAM",
  None: "NONE",
  AuthenticateOnly: "AUTHENTICATE_ONLY",
} as const;
export type AuthorizerTypeGatewaysRequest =
  | (typeof AuthorizerTypeGatewaysRequest)[keyof typeof AuthorizerTypeGatewaysRequest]
  | (string & {});

export const authorizerTypeGatewaysRequestSchema: EnumSchema<AuthorizerTypeGatewaysRequest> =
  s.enumOf<AuthorizerTypeGatewaysRequest>(AuthorizerTypeGatewaysRequest);
