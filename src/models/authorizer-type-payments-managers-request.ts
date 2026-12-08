import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of authorizer to use for the payment manager. CUSTOM_JWT - Authorize with a bearer
 * token. AWS_IAM - Authorize with your Amazon Web Services IAM credentials.
 */
export const AuthorizerTypePaymentsManagersRequest = {
  CustomJwt: "CUSTOM_JWT",
  AwsIam: "AWS_IAM",
} as const;
export type AuthorizerTypePaymentsManagersRequest =
  | (typeof AuthorizerTypePaymentsManagersRequest)[keyof typeof AuthorizerTypePaymentsManagersRequest]
  | (string & {});

export const authorizerTypePaymentsManagersRequestSchema: EnumSchema<AuthorizerTypePaymentsManagersRequest> =
  s.enumOf<AuthorizerTypePaymentsManagersRequest>(AuthorizerTypePaymentsManagersRequest);
