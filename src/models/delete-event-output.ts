import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteEventOutput = {
  /** The identifier of the event that was deleted. */
  eventId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEventOutputSchema: Schema<DeleteEventOutput> = s.object<DeleteEventOutput>(
  {
    eventId: s.string(),
  },
  { additionalProperties: s.json() },
);
