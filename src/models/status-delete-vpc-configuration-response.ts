import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the VPC configuration. Immediately after a delete request this is DELETING.
 */
export const StatusDeleteVpcConfigurationResponse = {
  Creating: "CREATING",
  Created: "CREATED",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusDeleteVpcConfigurationResponse =
  | (typeof StatusDeleteVpcConfigurationResponse)[keyof typeof StatusDeleteVpcConfigurationResponse]
  | (string & {});

export const statusDeleteVpcConfigurationResponseSchema: EnumSchema<StatusDeleteVpcConfigurationResponse> =
  s.enumOf<StatusDeleteVpcConfigurationResponse>(StatusDeleteVpcConfigurationResponse);
