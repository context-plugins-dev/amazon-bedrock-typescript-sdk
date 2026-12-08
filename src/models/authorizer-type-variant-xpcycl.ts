import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of authorizer used by the payment manager. CUSTOM_JWT - Authorize with a bearer token.
 * AWS_IAM - Authorize with your Amazon Web Services IAM credentials.
 */
export const AuthorizerTypeVariantXpcycl = {
  CustomJwt: "CUSTOM_JWT",
  AwsIam: "AWS_IAM",
} as const;
export type AuthorizerTypeVariantXpcycl =
  | (typeof AuthorizerTypeVariantXpcycl)[keyof typeof AuthorizerTypeVariantXpcycl]
  | (string & {});

export const authorizerTypeVariantXpcyclSchema: EnumSchema<AuthorizerTypeVariantXpcycl> =
  s.enumOf<AuthorizerTypeVariantXpcycl>(AuthorizerTypeVariantXpcycl);
