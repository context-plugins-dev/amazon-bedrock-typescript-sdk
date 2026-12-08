import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of authentication to use. */
export const TypeRedshiftProvisionedAuthConfiguration = {
  Iam: "IAM",
  UsernamePassword: "USERNAME_PASSWORD",
  Username: "USERNAME",
} as const;
export type TypeRedshiftProvisionedAuthConfiguration =
  | (typeof TypeRedshiftProvisionedAuthConfiguration)[keyof typeof TypeRedshiftProvisionedAuthConfiguration]
  | (string & {});

export const typeRedshiftProvisionedAuthConfigurationSchema: EnumSchema<TypeRedshiftProvisionedAuthConfiguration> =
  s.enumOf<TypeRedshiftProvisionedAuthConfiguration>(TypeRedshiftProvisionedAuthConfiguration);
