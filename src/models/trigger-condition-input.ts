import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messageBasedTriggerInputSchema,
  type MessageBasedTriggerInput,
} from "./message-based-trigger-input.js";
import { timeBasedTriggerInputSchema, type TimeBasedTriggerInput } from "./time-based-trigger-input.js";
import { tokenBasedTriggerInputSchema, type TokenBasedTriggerInput } from "./token-based-trigger-input.js";

/** Exactly one member is set. */
export type TriggerConditionInput = {
  messageBasedTrigger?: MessageBasedTriggerInput;
  tokenBasedTrigger?: TokenBasedTriggerInput;
  timeBasedTrigger?: TimeBasedTriggerInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const triggerConditionInputSchema: Schema<TriggerConditionInput> = s.object<TriggerConditionInput>(
  {
    messageBasedTrigger: s.optional(s.lazy(() => messageBasedTriggerInputSchema)),
    tokenBasedTrigger: s.optional(s.lazy(() => tokenBasedTriggerInputSchema)),
    timeBasedTrigger: s.optional(s.lazy(() => timeBasedTriggerInputSchema)),
  },
  { additionalProperties: s.json() },
);
