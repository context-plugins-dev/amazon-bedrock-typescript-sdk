import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the automation stream. This indicates whether the stream is available for
 * use. Possible values include ACTIVE, CONNECTING, and DISCONNECTED.
 */
export const StreamStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StreamStatus = (typeof StreamStatus)[keyof typeof StreamStatus] | (string & {});

export const streamStatusSchema: EnumSchema<StreamStatus> = s.enumOf<StreamStatus>(StreamStatus);
