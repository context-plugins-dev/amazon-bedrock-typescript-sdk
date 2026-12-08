import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StreamingConfiguration = {
  /**
   * Indicates whether response streaming is enabled for the gateway. When set to true, the gateway
   * streams responses from targets back to the client.
   */
  enableResponseStreaming?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamingConfigurationSchema: Schema<StreamingConfiguration> = s.object<StreamingConfiguration>(
  {
    enableResponseStreaming: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
