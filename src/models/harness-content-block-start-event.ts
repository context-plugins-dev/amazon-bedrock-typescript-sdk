import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessContentBlockStartSchema,
  type HarnessContentBlockStart,
} from "./harness-content-block-start.js";

export type HarnessContentBlockStartEvent = {
  /** The index of the content block within the message. */
  contentBlockIndex: number;
  /** Exactly one member is set. */
  start: HarnessContentBlockStart;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessContentBlockStartEventSchema: Schema<HarnessContentBlockStartEvent> =
  s.object<HarnessContentBlockStartEvent>(
    {
      contentBlockIndex: s.int(),
      start: harnessContentBlockStartSchema,
    },
    { additionalProperties: s.json() },
  );
