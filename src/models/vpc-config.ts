import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcConfig = {
  /** An array of IDs for each subnet in the VPC to use. */
  subnetIds: string[];
  /** An array of IDs for each security group in the VPC to use. */
  securityGroupIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcConfigSchema: Schema<VpcConfig> = s.object<VpcConfig>(
  {
    subnetIds: s.array(s.string()),
    securityGroupIds: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
