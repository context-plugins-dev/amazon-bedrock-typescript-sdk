import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { spanContextSchema, type SpanContext } from "./span-context.js";

/** Exactly one member is set. */
export type Context = {
  spanContext?: SpanContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contextSchema: Schema<Context> = s.object<Context>(
  {
    spanContext: s.optional(s.lazy(() => spanContextSchema)),
  },
  { additionalProperties: s.json() },
);
