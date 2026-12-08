import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of authentication to use. */
export const TypeRedshiftServerlessAuthConfiguration = {
  Iam: "IAM",
  UsernamePassword: "USERNAME_PASSWORD",
} as const;
export type TypeRedshiftServerlessAuthConfiguration =
  | (typeof TypeRedshiftServerlessAuthConfiguration)[keyof typeof TypeRedshiftServerlessAuthConfiguration]
  | (string & {});

export const typeRedshiftServerlessAuthConfigurationSchema: EnumSchema<TypeRedshiftServerlessAuthConfiguration> =
  s.enumOf<TypeRedshiftServerlessAuthConfiguration>(TypeRedshiftServerlessAuthConfiguration);
