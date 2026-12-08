import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  streamStatusAutomationStreamUpdateSchema,
  type StreamStatusAutomationStreamUpdate,
} from "./stream-status-automation-stream-update.js";

export type AutomationStreamUpdate = {
  /** The status of the automation stream. */
  streamStatus?: StreamStatusAutomationStreamUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automationStreamUpdateSchema: Schema<AutomationStreamUpdate> = s.object<AutomationStreamUpdate>(
  {
    streamStatus: s.optional(s.lazy(() => streamStatusAutomationStreamUpdateSchema)),
  },
  { additionalProperties: s.json() },
);
