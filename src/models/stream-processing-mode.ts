import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The processing mode. The processing mode. For more information, see Configure streaming response
 * behavior in the Amazon Bedrock User Guide.
 */
export const StreamProcessingMode = {
  Sync: "sync",
  Async: "async",
} as const;
export type StreamProcessingMode =
  | (typeof StreamProcessingMode)[keyof typeof StreamProcessingMode]
  | (string & {});

export const streamProcessingModeSchema: EnumSchema<StreamProcessingMode> =
  s.enumOf<StreamProcessingMode>(StreamProcessingMode);
