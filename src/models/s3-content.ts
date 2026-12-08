import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bedrockAgentS3LocationSchema, type BedrockAgentS3Location } from "./bedrock-agent-s3-location.js";

export type S3Content = {
  s3Location: BedrockAgentS3Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ContentSchema: Schema<S3Content> = s.object<S3Content>(
  {
    s3Location: bedrockAgentS3LocationSchema,
  },
  { additionalProperties: s.json() },
);
