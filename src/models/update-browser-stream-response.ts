import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { browserSessionStreamSchema, type BrowserSessionStream } from "./browser-session-stream.js";

export type UpdateBrowserStreamResponse = {
  /** The identifier of the browser. */
  browserIdentifier: string;
  /** The identifier of the browser session. */
  sessionId: string;
  streams: BrowserSessionStream;
  /** The time at which the browser stream was updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBrowserStreamResponseSchema: Schema<UpdateBrowserStreamResponse> =
  s.object<UpdateBrowserStreamResponse>(
    {
      browserIdentifier: s.string(),
      sessionId: s.string(),
      streams: browserSessionStreamSchema,
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
