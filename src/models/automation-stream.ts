import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamStatusSchema, type StreamStatus } from "./stream-status.js";

export type AutomationStream = {
  /**
   * The endpoint URL for the automation stream. This URL is used to establish a WebSocket
   * connection to the stream for sending commands and receiving responses.
   */
  streamEndpoint: string;
  /**
   * The current status of the automation stream. This indicates whether the stream is available for
   * use. Possible values include ACTIVE, CONNECTING, and DISCONNECTED.
   */
  streamStatus: StreamStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automationStreamSchema: Schema<AutomationStream> = s.object<AutomationStream>(
  {
    streamEndpoint: s.string(),
    streamStatus: streamStatusSchema,
  },
  { additionalProperties: s.json() },
);
