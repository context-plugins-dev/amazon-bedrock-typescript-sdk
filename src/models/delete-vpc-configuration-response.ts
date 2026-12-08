import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteVpcConfigurationResponseSchema,
  type StatusDeleteVpcConfigurationResponse,
} from "./status-delete-vpc-configuration-response.js";

export type DeleteVpcConfigurationResponse = {
  /** The unique identifier of the VPC configuration being deleted. */
  vpcConfigurationId: string;
  /**
   * The current status of the VPC configuration. Immediately after a delete request this is
   * DELETING.
   */
  status: StatusDeleteVpcConfigurationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVpcConfigurationResponseSchema: Schema<DeleteVpcConfigurationResponse> =
  s.object<DeleteVpcConfigurationResponse>(
    {
      vpcConfigurationId: s.string(),
      status: statusDeleteVpcConfigurationResponseSchema,
    },
    { additionalProperties: s.json() },
  );
