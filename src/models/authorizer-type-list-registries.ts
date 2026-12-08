import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AuthorizerTypeListRegistries = {
  CustomJwt: "CUSTOM_JWT",
  AwsIam: "AWS_IAM",
} as const;
export type AuthorizerTypeListRegistries =
  | (typeof AuthorizerTypeListRegistries)[keyof typeof AuthorizerTypeListRegistries]
  | (string & {});

export const authorizerTypeListRegistriesSchema: EnumSchema<AuthorizerTypeListRegistries> =
  s.enumOf<AuthorizerTypeListRegistries>(AuthorizerTypeListRegistries);
