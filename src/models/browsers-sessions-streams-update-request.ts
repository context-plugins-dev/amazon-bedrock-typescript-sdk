import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamUpdateSchema, type StreamUpdate } from "./stream-update.js";

export type BrowsersSessionsStreamsUpdateRequest = {
  /** Exactly one member is set. */
  streamUpdate: StreamUpdate;
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browsersSessionsStreamsUpdateRequestSchema: Schema<BrowsersSessionsStreamsUpdateRequest> =
  s.object<BrowsersSessionsStreamsUpdateRequest>(
    {
      streamUpdate: streamUpdateSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
