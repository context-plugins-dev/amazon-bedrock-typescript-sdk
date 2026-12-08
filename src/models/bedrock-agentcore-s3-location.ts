import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentcoreS3Location = {
  /** The name of the Amazon S3 bucket where the resource is stored. */
  bucket: string;
  /** The name of the Amazon S3 prefix/key where the resource is stored. */
  prefix: string;
  /** The name of the Amazon S3 version ID where the resource is stored (Optional). */
  versionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreS3LocationSchema: Schema<BedrockAgentcoreS3Location> =
  s.object<BedrockAgentcoreS3Location>(
    {
      bucket: s.string(),
      prefix: s.string(),
      versionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
