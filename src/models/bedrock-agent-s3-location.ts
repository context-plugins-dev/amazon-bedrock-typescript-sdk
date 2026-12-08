import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentS3Location = {
  /** The location's URI. For example, s3://my-bucket/chunk-processor/. */
  uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentS3LocationSchema: Schema<BedrockAgentS3Location> = s.object<BedrockAgentS3Location>(
  {
    uri: s.string(),
  },
  { additionalProperties: s.json() },
);
