import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of authorizer for the updated payment manager. */
export const AuthorizerTypeUpdatePaymentManagerResponse = {
  CustomJwt: "CUSTOM_JWT",
  AwsIam: "AWS_IAM",
} as const;
export type AuthorizerTypeUpdatePaymentManagerResponse =
  | (typeof AuthorizerTypeUpdatePaymentManagerResponse)[keyof typeof AuthorizerTypeUpdatePaymentManagerResponse]
  | (string & {});

export const authorizerTypeUpdatePaymentManagerResponseSchema: EnumSchema<AuthorizerTypeUpdatePaymentManagerResponse> =
  s.enumOf<AuthorizerTypeUpdatePaymentManagerResponse>(AuthorizerTypeUpdatePaymentManagerResponse);
