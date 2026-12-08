import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IngestDataOutput = {
  /**
   * The identifier of the session that the service ingested the content into. This value echoes the
   * session identifier from the request, or the identifier that the service generated when you did
   * not provide one.
   */
  sessionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestDataOutputSchema: Schema<IngestDataOutput> = s.object<IngestDataOutput>(
  {
    sessionId: s.string(),
  },
  { additionalProperties: s.json() },
);
