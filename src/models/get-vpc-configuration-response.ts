import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcConfigurationSchema, type VpcConfiguration } from "./vpc-configuration.js";

export type GetVpcConfigurationResponse = {
  vpcConfiguration: VpcConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVpcConfigurationResponseSchema: Schema<GetVpcConfigurationResponse> =
  s.object<GetVpcConfigurationResponse>(
    {
      vpcConfiguration: vpcConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
