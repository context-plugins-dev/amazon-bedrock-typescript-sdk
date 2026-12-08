import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListRegistries = {
  Creating: "CREATING",
  Ready: "READY",
  Updating: "UPDATING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusListRegistries =
  | (typeof StatusListRegistries)[keyof typeof StatusListRegistries]
  | (string & {});

export const statusListRegistriesSchema: EnumSchema<StatusListRegistries> =
  s.enumOf<StatusListRegistries>(StatusListRegistries);
