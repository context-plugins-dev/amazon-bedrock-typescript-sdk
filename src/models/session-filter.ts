import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventFilterSchema, type EventFilter } from "./event-filter.js";

export type SessionFilter = {
  /** The event filter condition to apply. Use this to filter sessions based on event presence. */
  eventFilter?: EventFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionFilterSchema: Schema<SessionFilter> = s.object<SessionFilter>(
  {
    eventFilter: s.optional(s.lazy(() => eventFilterSchema)),
  },
  { additionalProperties: s.json() },
);
