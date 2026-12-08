import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentRuntimeS3Location = {
  /** The path to the Amazon S3 bucket where the image is stored. */
  uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeS3LocationSchema: Schema<BedrockAgentRuntimeS3Location> =
  s.object<BedrockAgentRuntimeS3Location>(
    {
      uri: s.string(),
    },
    { additionalProperties: s.json() },
  );
