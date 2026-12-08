import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageBasedTriggerSchema, type MessageBasedTrigger } from "./message-based-trigger.js";
import { timeBasedTriggerSchema, type TimeBasedTrigger } from "./time-based-trigger.js";
import { tokenBasedTriggerSchema, type TokenBasedTrigger } from "./token-based-trigger.js";

/** Exactly one member is set. */
export type TriggerCondition = {
  messageBasedTrigger?: MessageBasedTrigger;
  tokenBasedTrigger?: TokenBasedTrigger;
  timeBasedTrigger?: TimeBasedTrigger;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const triggerConditionSchema: Schema<TriggerCondition> = s.object<TriggerCondition>(
  {
    messageBasedTrigger: s.optional(s.lazy(() => messageBasedTriggerSchema)),
    tokenBasedTrigger: s.optional(s.lazy(() => tokenBasedTriggerSchema)),
    timeBasedTrigger: s.optional(s.lazy(() => timeBasedTriggerSchema)),
  },
  { additionalProperties: s.json() },
);
