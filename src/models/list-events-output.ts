import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSchema, type Event } from "./event.js";

export type ListEventsOutput = {
  /** The list of events that match the specified criteria. */
  events: Event[];
  /**
   * The token to use in a subsequent request to get the next set of results. This value is null
   * when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEventsOutputSchema: Schema<ListEventsOutput> = s.object<ListEventsOutput>(
  {
    events: s.array(s.lazy(() => eventSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
