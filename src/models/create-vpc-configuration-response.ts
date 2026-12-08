import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockVpcconfigurationsApiSchema,
  type StatusAmazonBedrockVpcconfigurationsApi,
} from "./status-amazon-bedrock-vpcconfigurations-api.js";

export type CreateVpcConfigurationResponse = {
  /** The unique identifier of the VPC configuration that was created. */
  vpcConfigurationId: string;
  /** The current status of the VPC configuration. Immediately after creation this is CREATING. */
  status: StatusAmazonBedrockVpcconfigurationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVpcConfigurationResponseSchema: Schema<CreateVpcConfigurationResponse> =
  s.object<CreateVpcConfigurationResponse>(
    {
      vpcConfigurationId: s.string(),
      status: statusAmazonBedrockVpcconfigurationsApiSchema,
    },
    { additionalProperties: s.json() },
  );
