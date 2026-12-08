import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageMetadataSchema, type MessageMetadata } from "./message-metadata.js";

/** Exactly one member is set. */
export type ExtractionJobMessages = {
  /** The list of messages that compose this extraction job. */
  messagesList?: MessageMetadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractionJobMessagesSchema: Schema<ExtractionJobMessages> = s.object<ExtractionJobMessages>(
  {
    messagesList: s.optional(s.array(s.lazy(() => messageMetadataSchema))),
  },
  { additionalProperties: s.json() },
);
