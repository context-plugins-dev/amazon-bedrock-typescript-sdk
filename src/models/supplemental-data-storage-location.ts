import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bedrockAgentS3LocationSchema, type BedrockAgentS3Location } from "./bedrock-agent-s3-location.js";

export type SupplementalDataStorageLocation = {
  /** Specifies the storage service used for this location. @default "S3" */
  type?: "S3";
  s3Location?: BedrockAgentS3Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supplementalDataStorageLocationSchema: Schema<SupplementalDataStorageLocation> =
  s.object<SupplementalDataStorageLocation>(
    {
      type: s.defaulted(s.literal("S3"), "S3"),
      s3Location: s.optional(s.lazy(() => bedrockAgentS3LocationSchema)),
    },
    { additionalProperties: s.json() },
  );
