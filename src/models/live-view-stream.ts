import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LiveViewStream = {
  /**
   * The endpoint URL for the live view stream. This URL is used to establish a connection to
   * receive visual updates from the browser session.
   */
  streamEndpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const liveViewStreamSchema: Schema<LiveViewStream> = s.object<LiveViewStream>(
  {
    streamEndpoint: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
