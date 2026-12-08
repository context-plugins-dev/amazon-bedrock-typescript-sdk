import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated authorizer type for the payment manager. */
export const AuthorizerTypePaymentsManagersRequestUpdatePaymentManager = {
  CustomJwt: "CUSTOM_JWT",
  AwsIam: "AWS_IAM",
} as const;
export type AuthorizerTypePaymentsManagersRequestUpdatePaymentManager =
  | (typeof AuthorizerTypePaymentsManagersRequestUpdatePaymentManager)[keyof typeof AuthorizerTypePaymentsManagersRequestUpdatePaymentManager]
  | (string & {});

export const authorizerTypePaymentsManagersRequestUpdatePaymentManagerSchema: EnumSchema<AuthorizerTypePaymentsManagersRequestUpdatePaymentManager> =
  s.enumOf<AuthorizerTypePaymentsManagersRequestUpdatePaymentManager>(
    AuthorizerTypePaymentsManagersRequestUpdatePaymentManager,
  );
