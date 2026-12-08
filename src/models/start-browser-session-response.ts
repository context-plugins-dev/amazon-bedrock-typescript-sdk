import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { browserSessionStreamSchema, type BrowserSessionStream } from "./browser-session-stream.js";

export type StartBrowserSessionResponse = {
  /** The identifier of the browser. */
  browserIdentifier: string;
  /** The unique identifier of the created browser session. */
  sessionId: string;
  /** The timestamp when the browser session was created. */
  createdAt: Date;
  streams?: BrowserSessionStream;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startBrowserSessionResponseSchema: Schema<StartBrowserSessionResponse> =
  s.object<StartBrowserSessionResponse>(
    {
      browserIdentifier: s.string(),
      sessionId: s.string(),
      createdAt: s.dateTime(),
      streams: s.optional(s.lazy(() => browserSessionStreamSchema)),
    },
    { additionalProperties: s.json() },
  );
