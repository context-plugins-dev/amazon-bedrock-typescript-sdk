import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the updated registry. Possible values include CREATING, READY, UPDATING,
 * CREATE_FAILED, UPDATE_FAILED, DELETING, and DELETE_FAILED.
 */
export const StatusUpdateRegistryResponse = {
  Creating: "CREATING",
  Ready: "READY",
  Updating: "UPDATING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusUpdateRegistryResponse =
  | (typeof StatusUpdateRegistryResponse)[keyof typeof StatusUpdateRegistryResponse]
  | (string & {});

export const statusUpdateRegistryResponseSchema: EnumSchema<StatusUpdateRegistryResponse> =
  s.enumOf<StatusUpdateRegistryResponse>(StatusUpdateRegistryResponse);
