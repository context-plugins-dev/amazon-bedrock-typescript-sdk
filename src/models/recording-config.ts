import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlS3LocationSchema,
  type BedrockAgentcoreControlS3Location,
} from "./bedrock-agentcore-control-s3-location.js";

export type RecordingConfig = {
  /**
   * Indicates whether recording is enabled for the browser. When set to true, browser sessions are
   * recorded.
   */
  enabled?: boolean;
  s3Location?: BedrockAgentcoreControlS3Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordingConfigSchema: Schema<RecordingConfig> = s.object<RecordingConfig>(
  {
    enabled: s.optional(s.boolean()),
    s3Location: s.optional(s.lazy(() => bedrockAgentcoreControlS3LocationSchema)),
  },
  { additionalProperties: s.json() },
);
