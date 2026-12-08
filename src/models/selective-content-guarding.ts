import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messagesSchema, type Messages } from "./messages.js";
import { systemSchema, type System } from "./system.js";

export type SelectiveContentGuarding = {
  /** Selective guarding mode for system prompts." */
  system?: System;
  /** Selective guarding mode for user messages. */
  messages?: Messages;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const selectiveContentGuardingSchema: Schema<SelectiveContentGuarding> =
  s.object<SelectiveContentGuarding>(
    {
      system: s.optional(s.lazy(() => systemSchema)),
      messages: s.optional(s.lazy(() => messagesSchema)),
    },
    { additionalProperties: s.json() },
  );
