import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated authorizer type for the gateway. */
export const AuthorizerTypeVariantNfnbwy = {
  CustomJwt: "CUSTOM_JWT",
  AwsIam: "AWS_IAM",
  None: "NONE",
  AuthenticateOnly: "AUTHENTICATE_ONLY",
} as const;
export type AuthorizerTypeVariantNfnbwy =
  | (typeof AuthorizerTypeVariantNfnbwy)[keyof typeof AuthorizerTypeVariantNfnbwy]
  | (string & {});

export const authorizerTypeVariantNfnbwySchema: EnumSchema<AuthorizerTypeVariantNfnbwy> =
  s.enumOf<AuthorizerTypeVariantNfnbwy>(AuthorizerTypeVariantNfnbwy);
