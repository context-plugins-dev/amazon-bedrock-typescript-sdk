import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the browser session. Possible values include ACTIVE, STOPPING, and STOPPED.
 */
export const StatusReady = {
  Ready: "READY",
  Terminated: "TERMINATED",
} as const;
export type StatusReady = (typeof StatusReady)[keyof typeof StatusReady] | (string & {});

export const statusReadySchema: EnumSchema<StatusReady> = s.enumOf<StatusReady>(StatusReady);
