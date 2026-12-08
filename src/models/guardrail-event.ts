import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionGuardrailEventSchema, type ActionGuardrailEvent } from "./action-guardrail-event.js";

export type GuardrailEvent = {
  /** The guardrail action. */
  action?: ActionGuardrailEvent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailEventSchema: Schema<GuardrailEvent> = s.object<GuardrailEvent>(
  {
    action: s.optional(s.lazy(() => actionGuardrailEventSchema)),
  },
  { additionalProperties: s.json() },
);
