import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSchema, type Event } from "./event.js";

export type GetEventOutput = {
  event: Event;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEventOutputSchema: Schema<GetEventOutput> = s.object<GetEventOutput>(
  {
    event: eventSchema,
  },
  { additionalProperties: s.json() },
);
