import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ingestPayloadTypeSchema, type IngestPayloadType } from "./ingest-payload-type.js";

export type InlineMemoryContent = {
  /** The list of content payload items to ingest. */
  payload: IngestPayloadType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlineMemoryContentSchema: Schema<InlineMemoryContent> = s.object<InlineMemoryContent>(
  {
    payload: s.array(s.lazy(() => ingestPayloadTypeSchema)),
  },
  { additionalProperties: s.json() },
);
