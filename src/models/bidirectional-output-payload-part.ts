import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BidirectionalOutputPayloadPart = {
  /** The speech output of the bidirectional stream. */
  bytes?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bidirectionalOutputPayloadPartSchema: Schema<BidirectionalOutputPayloadPart> =
  s.object<BidirectionalOutputPayloadPart>(
    {
      bytes: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
