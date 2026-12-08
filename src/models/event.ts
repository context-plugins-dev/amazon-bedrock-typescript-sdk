import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { branchSchema, type Branch } from "./branch.js";
import { metadataValueSchema, type MetadataValue } from "./metadata-value.js";
import { payloadTypeSchema, type PayloadType } from "./payload-type.js";

export type Event = {
  /** The identifier of the AgentCore Memory resource containing the event. */
  memoryId: string;
  /** The identifier of the actor associated with the event. */
  actorId: string;
  /** The identifier of the session containing the event. */
  sessionId: string;
  /** The unique identifier of the event. */
  eventId: string;
  /** The timestamp when the event occurred. */
  eventTimestamp: string;
  /** The content payload of the event. */
  payload: PayloadType[];
  branch?: Branch;
  /** Metadata associated with an event. */
  metadata?: Record<string, MetadataValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSchema: Schema<Event> = s.object<Event>(
  {
    memoryId: s.string(),
    actorId: s.string(),
    sessionId: s.string(),
    eventId: s.string(),
    eventTimestamp: s.string(),
    payload: s.array(s.lazy(() => payloadTypeSchema)),
    branch: s.optional(s.lazy(() => branchSchema)),
    metadata: s.optional(
      s.record(
        s.string(),
        s.lazy(() => metadataValueSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
