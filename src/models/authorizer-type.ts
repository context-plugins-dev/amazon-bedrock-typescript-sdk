import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of authorizer used by the gateway. */
export const AuthorizerType = {
  CustomJwt: "CUSTOM_JWT",
  AwsIam: "AWS_IAM",
  None: "NONE",
  AuthenticateOnly: "AUTHENTICATE_ONLY",
} as const;
export type AuthorizerType = (typeof AuthorizerType)[keyof typeof AuthorizerType] | (string & {});

export const authorizerTypeSchema: EnumSchema<AuthorizerType> = s.enumOf<AuthorizerType>(AuthorizerType);
