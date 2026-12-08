import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ec2ConfigurationSchema, type Ec2Configuration } from "./ec2-configuration.js";

/** Exactly one member is set. */
export type ComputeConfiguration = {
  ec2Configuration?: Ec2Configuration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computeConfigurationSchema: Schema<ComputeConfiguration> = s.object<ComputeConfiguration>(
  {
    ec2Configuration: s.optional(s.lazy(() => ec2ConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
