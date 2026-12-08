import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentDeltaEventSchema, type ContentDeltaEvent } from "./content-delta-event.js";
import { contentStopEventSchema, type ContentStopEvent } from "./content-stop-event.js";

export type ResponseChunk = {
  contentStart?: Record<string, unknown>;
  contentDelta?: ContentDeltaEvent;
  contentStop?: ContentStopEvent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const responseChunkSchema: Schema<ResponseChunk> = s.object<ResponseChunk>(
  {
    contentStart: s.optional(s.record(s.string(), s.unknown())),
    contentDelta: s.optional(s.lazy(() => contentDeltaEventSchema)),
    contentStop: s.optional(s.lazy(() => contentStopEventSchema)),
  },
  { additionalProperties: s.json() },
);
