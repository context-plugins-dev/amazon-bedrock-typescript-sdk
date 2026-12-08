import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentBlockStartSchema, type ContentBlockStart } from "./content-block-start.js";

export type ContentBlockStartEvent = {
  /** Exactly one member is set. */
  start: ContentBlockStart;
  /** The index for a content block start event. */
  contentBlockIndex: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentBlockStartEventSchema: Schema<ContentBlockStartEvent> = s.object<ContentBlockStartEvent>(
  {
    start: contentBlockStartSchema,
    contentBlockIndex: s.int(),
  },
  { additionalProperties: s.json() },
);
