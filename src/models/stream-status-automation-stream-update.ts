import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the automation stream. */
export const StreamStatusAutomationStreamUpdate = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StreamStatusAutomationStreamUpdate =
  | (typeof StreamStatusAutomationStreamUpdate)[keyof typeof StreamStatusAutomationStreamUpdate]
  | (string & {});

export const streamStatusAutomationStreamUpdateSchema: EnumSchema<StreamStatusAutomationStreamUpdate> =
  s.enumOf<StreamStatusAutomationStreamUpdate>(StreamStatusAutomationStreamUpdate);
