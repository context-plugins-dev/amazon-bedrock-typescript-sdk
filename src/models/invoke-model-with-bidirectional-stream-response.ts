import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  invokeModelWithBidirectionalStreamOutputSchema,
  type InvokeModelWithBidirectionalStreamOutput,
} from "./invoke-model-with-bidirectional-stream-output.js";

export type InvokeModelWithBidirectionalStreamResponse = {
  /** Exactly one member is set. */
  body: InvokeModelWithBidirectionalStreamOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeModelWithBidirectionalStreamResponseSchema: Schema<InvokeModelWithBidirectionalStreamResponse> =
  s.object<InvokeModelWithBidirectionalStreamResponse>(
    {
      body: invokeModelWithBidirectionalStreamOutputSchema,
    },
    { additionalProperties: s.json() },
  );
