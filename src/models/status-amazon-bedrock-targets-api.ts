import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the target. */
export const StatusAmazonBedrockTargetsApi = {
  Creating: "CREATING",
  Updating: "UPDATING",
  UpdateUnsuccessful: "UPDATE_UNSUCCESSFUL",
  Deleting: "DELETING",
  Ready: "READY",
  Failed: "FAILED",
  Synchronizing: "SYNCHRONIZING",
  SynchronizeUnsuccessful: "SYNCHRONIZE_UNSUCCESSFUL",
  CreatePendingAuth: "CREATE_PENDING_AUTH",
  UpdatePendingAuth: "UPDATE_PENDING_AUTH",
  SynchronizePendingAuth: "SYNCHRONIZE_PENDING_AUTH",
} as const;
export type StatusAmazonBedrockTargetsApi =
  | (typeof StatusAmazonBedrockTargetsApi)[keyof typeof StatusAmazonBedrockTargetsApi]
  | (string & {});

export const statusAmazonBedrockTargetsApiSchema: EnumSchema<StatusAmazonBedrockTargetsApi> =
  s.enumOf<StatusAmazonBedrockTargetsApi>(StatusAmazonBedrockTargetsApi);
