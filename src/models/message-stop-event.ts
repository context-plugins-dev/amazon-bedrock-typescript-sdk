import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stopReasonSchema, type StopReason } from "./stop-reason.js";

export type MessageStopEvent = {
  /** The reason why the model stopped generating output. */
  stopReason: StopReason;
  /** The additional model response fields. */
  additionalModelResponseFields?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageStopEventSchema: Schema<MessageStopEvent> = s.object<MessageStopEvent>(
  {
    stopReason: stopReasonSchema,
    additionalModelResponseFields: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
