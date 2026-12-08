import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeS3LocationSchema,
  type BedrockAgentRuntimeS3Location,
} from "./bedrock-agent-runtime-s3-location.js";

/** Exactly one member is set. */
export type BedrockAgentRuntimeImageSource = {
  /**
   * The raw image bytes for the image. If you use an Amazon Web Services SDK, you don't need to
   * encode the image bytes in base64.
   */
  bytes?: string;
  s3Location?: BedrockAgentRuntimeS3Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeImageSourceSchema: Schema<BedrockAgentRuntimeImageSource> =
  s.object<BedrockAgentRuntimeImageSource>(
    {
      bytes: s.optional(s.string()),
      s3Location: s.optional(s.lazy(() => bedrockAgentRuntimeS3LocationSchema)),
    },
    { additionalProperties: s.json() },
  );
