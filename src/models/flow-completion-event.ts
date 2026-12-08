import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { completionReasonSchema, type CompletionReason } from "./completion-reason.js";

export type FlowCompletionEvent = {
  /** The reason that the flow completed. */
  completionReason: CompletionReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowCompletionEventSchema: Schema<FlowCompletionEvent> = s.object<FlowCompletionEvent>(
  {
    completionReason: completionReasonSchema,
  },
  { additionalProperties: s.json() },
);
