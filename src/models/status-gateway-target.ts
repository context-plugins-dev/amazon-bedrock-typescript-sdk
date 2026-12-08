import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the gateway target. */
export const StatusGatewayTarget = {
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
export type StatusGatewayTarget =
  | (typeof StatusGatewayTarget)[keyof typeof StatusGatewayTarget]
  | (string & {});

export const statusGatewayTargetSchema: EnumSchema<StatusGatewayTarget> =
  s.enumOf<StatusGatewayTarget>(StatusGatewayTarget);
