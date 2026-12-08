import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the code interpreter session. Possible values include ACTIVE, STOPPING, and
 * STOPPED.
 */
export const StatusTerminated = {
  Ready: "READY",
  Terminated: "TERMINATED",
} as const;
export type StatusTerminated = (typeof StatusTerminated)[keyof typeof StatusTerminated] | (string & {});

export const statusTerminatedSchema: EnumSchema<StatusTerminated> =
  s.enumOf<StatusTerminated>(StatusTerminated);
