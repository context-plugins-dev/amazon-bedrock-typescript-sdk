import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the payment manager. Possible values include CREATING, READY, UPDATING,
 * DELETING, CREATE_FAILED, UPDATE_FAILED, and DELETE_FAILED.
 */
export const StatusCreating = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Ready: "READY",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusCreating = (typeof StatusCreating)[keyof typeof StatusCreating] | (string & {});

export const statusCreatingSchema: EnumSchema<StatusCreating> = s.enumOf<StatusCreating>(StatusCreating);
