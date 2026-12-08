import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { automationStreamUpdateSchema, type AutomationStreamUpdate } from "./automation-stream-update.js";

/** Exactly one member is set. */
export type StreamUpdate = {
  automationStreamUpdate?: AutomationStreamUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamUpdateSchema: Schema<StreamUpdate> = s.object<StreamUpdate>(
  {
    automationStreamUpdate: s.optional(s.lazy(() => automationStreamUpdateSchema)),
  },
  { additionalProperties: s.json() },
);
