import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusReadySchema, type StatusReady } from "./status-ready.js";

export type BrowserSessionSummary = {
  /**
   * The unique identifier of the browser associated with the session. This identifier specifies
   * which browser environment is used for the session.
   */
  browserIdentifier: string;
  /**
   * The unique identifier of the browser session. This identifier is used in operations that
   * interact with the session.
   */
  sessionId: string;
  /** The name of the browser session. This name helps identify and manage the session. */
  name?: string;
  /**
   * The current status of the browser session. Possible values include ACTIVE, STOPPING, and
   * STOPPED.
   */
  status: StatusReady;
  /** The timestamp when the browser session was created. This value is in ISO 8601 format. */
  createdAt: Date;
  /** The timestamp when the browser session was last updated. This value is in ISO 8601 format. */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browserSessionSummarySchema: Schema<BrowserSessionSummary> = s.object<BrowserSessionSummary>(
  {
    browserIdentifier: s.string(),
    sessionId: s.string(),
    name: s.optional(s.string()),
    status: statusReadySchema,
    createdAt: s.dateTime(),
    lastUpdatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
