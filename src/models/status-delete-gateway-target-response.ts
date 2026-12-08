import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the gateway target deletion. */
export const StatusDeleteGatewayTargetResponse = {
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
export type StatusDeleteGatewayTargetResponse =
  | (typeof StatusDeleteGatewayTargetResponse)[keyof typeof StatusDeleteGatewayTargetResponse]
  | (string & {});

export const statusDeleteGatewayTargetResponseSchema: EnumSchema<StatusDeleteGatewayTargetResponse> =
  s.enumOf<StatusDeleteGatewayTargetResponse>(StatusDeleteGatewayTargetResponse);
