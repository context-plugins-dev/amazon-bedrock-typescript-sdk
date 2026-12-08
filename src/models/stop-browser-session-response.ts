import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopBrowserSessionResponse = {
  /** The identifier of the browser. */
  browserIdentifier: string;
  /** The identifier of the browser session. */
  sessionId: string;
  /** The time at which the browser session was last updated. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopBrowserSessionResponseSchema: Schema<StopBrowserSessionResponse> =
  s.object<StopBrowserSessionResponse>(
    {
      browserIdentifier: s.string(),
      sessionId: s.string(),
      lastUpdatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
