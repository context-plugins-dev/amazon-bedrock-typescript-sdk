import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Authorizer type for the gateway. */
export const AuthorizerTypeGetGatewayResponse = {
  CustomJwt: "CUSTOM_JWT",
  AwsIam: "AWS_IAM",
  None: "NONE",
  AuthenticateOnly: "AUTHENTICATE_ONLY",
} as const;
export type AuthorizerTypeGetGatewayResponse =
  | (typeof AuthorizerTypeGetGatewayResponse)[keyof typeof AuthorizerTypeGetGatewayResponse]
  | (string & {});

export const authorizerTypeGetGatewayResponseSchema: EnumSchema<AuthorizerTypeGetGatewayResponse> =
  s.enumOf<AuthorizerTypeGetGatewayResponse>(AuthorizerTypeGetGatewayResponse);
