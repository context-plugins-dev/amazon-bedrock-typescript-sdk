import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BidirectionalInputPayloadPart = {
  /** The audio content for the bidirectional input. */
  bytes?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bidirectionalInputPayloadPartSchema: Schema<BidirectionalInputPayloadPart> =
  s.object<BidirectionalInputPayloadPart>(
    {
      bytes: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
