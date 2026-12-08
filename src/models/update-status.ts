import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current status of the deployment update. */
export const UpdateStatus = {
  Updating: "Updating",
  UpdateCompleted: "UpdateCompleted",
  UpdateFailed: "UpdateFailed",
} as const;
export type UpdateStatus = (typeof UpdateStatus)[keyof typeof UpdateStatus] | (string & {});

export const updateStatusSchema: EnumSchema<UpdateStatus> = s.enumOf<UpdateStatus>(UpdateStatus);
