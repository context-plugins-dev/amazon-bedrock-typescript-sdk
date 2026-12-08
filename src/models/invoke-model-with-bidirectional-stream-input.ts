import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bidirectionalInputPayloadPartSchema,
  type BidirectionalInputPayloadPart,
} from "./bidirectional-input-payload-part.js";

/** Exactly one member is set. */
export type InvokeModelWithBidirectionalStreamInput = {
  chunk?: BidirectionalInputPayloadPart;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeModelWithBidirectionalStreamInputSchema: Schema<InvokeModelWithBidirectionalStreamInput> =
  s.object<InvokeModelWithBidirectionalStreamInput>(
    {
      chunk: s.optional(s.lazy(() => bidirectionalInputPayloadPartSchema)),
    },
    { additionalProperties: s.json() },
  );
