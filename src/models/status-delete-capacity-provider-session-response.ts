import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the capacity provider session. When the status is Deleting, the session is
 * being deleted and is not available. When the status is Deleted, the session is no longer
 * available.
 */
export const StatusDeleteCapacityProviderSessionResponse = {
  Provisioning: "Provisioning",
  Deprovisioning: "Deprovisioning",
  Active: "Active",
  Deleting: "Deleting",
  Deleted: "Deleted",
  Stopped: "Stopped",
} as const;
export type StatusDeleteCapacityProviderSessionResponse =
  | (typeof StatusDeleteCapacityProviderSessionResponse)[keyof typeof StatusDeleteCapacityProviderSessionResponse]
  | (string & {});

export const statusDeleteCapacityProviderSessionResponseSchema: EnumSchema<StatusDeleteCapacityProviderSessionResponse> =
  s.enumOf<StatusDeleteCapacityProviderSessionResponse>(StatusDeleteCapacityProviderSessionResponse);
