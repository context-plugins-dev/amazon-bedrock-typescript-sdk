import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { decisionSchema, type Decision } from "./decision.js";
import { typeHarnessHookEventSchema, type TypeHarnessHookEvent } from "./type-harness-hook-event.js";

export type HarnessHookEvent = {
  /** The unique identifier for this hook event. */
  hookEventId: string;
  /** The name of the hook that ran. */
  name: string;
  /** The type of lifecycle hook event. */
  type: TypeHarnessHookEvent;
  /**
   * The decision applied to the hook event. This field is present only for blocking Lambda targets.
   */
  decision?: Decision;
  /** The optional reason for the applied decision. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessHookEventSchema: Schema<HarnessHookEvent> = s.object<HarnessHookEvent>(
  {
    hookEventId: s.string(),
    name: s.string(),
    type: typeHarnessHookEventSchema,
    decision: s.optional(s.lazy(() => decisionSchema)),
    reason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
