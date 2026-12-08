import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContentBlockStopEvent = {
  /** The index for a content block. */
  contentBlockIndex: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentBlockStopEventSchema: Schema<ContentBlockStopEvent> = s.object<ContentBlockStopEvent>(
  {
    contentBlockIndex: s.int(),
  },
  { additionalProperties: s.json() },
);
