import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessContentBlockStopEvent = {
  /** The index of the content block that ended. */
  contentBlockIndex: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessContentBlockStopEventSchema: Schema<HarnessContentBlockStopEvent> =
  s.object<HarnessContentBlockStopEvent>(
    {
      contentBlockIndex: s.int(),
    },
    { additionalProperties: s.json() },
  );
