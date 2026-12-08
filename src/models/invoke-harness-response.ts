import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  invokeHarnessStreamOutputSchema,
  type InvokeHarnessStreamOutput,
} from "./invoke-harness-stream-output.js";

export type InvokeHarnessResponse = {
  /** Exactly one member is set. */
  stream: InvokeHarnessStreamOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeHarnessResponseSchema: Schema<InvokeHarnessResponse> = s.object<InvokeHarnessResponse>(
  {
    stream: invokeHarnessStreamOutputSchema,
  },
  { additionalProperties: s.json() },
);
