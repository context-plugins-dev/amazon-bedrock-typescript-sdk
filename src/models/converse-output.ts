import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageSchema, type Message } from "./message.js";

/** Exactly one member is set. */
export type ConverseOutput = {
  message?: Message;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const converseOutputSchema: Schema<ConverseOutput> = s.object<ConverseOutput>(
  {
    message: s.optional(s.lazy(() => messageSchema)),
  },
  { additionalProperties: s.json() },
);
