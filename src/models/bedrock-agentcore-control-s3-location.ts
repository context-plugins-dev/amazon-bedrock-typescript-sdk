import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentcoreControlS3Location = {
  /** The name of the Amazon S3 bucket. This bucket contains the stored data. */
  bucket: string;
  /**
   * The prefix for objects in the Amazon S3 bucket. This prefix is added to the object keys to
   * organize the data.
   */
  prefix: string;
  /**
   * The version ID of the Amazon Amazon S3 object. If not specified, the latest version of the
   * object is used.
   */
  versionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlS3LocationSchema: Schema<BedrockAgentcoreControlS3Location> =
  s.object<BedrockAgentcoreControlS3Location>(
    {
      bucket: s.string(),
      prefix: s.string(),
      versionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
