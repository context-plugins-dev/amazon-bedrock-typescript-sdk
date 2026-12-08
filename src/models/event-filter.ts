import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The event filter condition to apply. Use this to filter sessions based on event presence. */
export const EventFilter = {
  HasEvents: "HAS_EVENTS",
} as const;
export type EventFilter = (typeof EventFilter)[keyof typeof EventFilter] | (string & {});

export const eventFilterSchema: EnumSchema<EventFilter> = s.enumOf<EventFilter>(EventFilter);
