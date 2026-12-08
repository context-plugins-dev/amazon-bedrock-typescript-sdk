import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bedrockAgentS3LocationSchema, type BedrockAgentS3Location } from "./bedrock-agent-s3-location.js";

export type IntermediateStorage = {
  s3Location: BedrockAgentS3Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intermediateStorageSchema: Schema<IntermediateStorage> = s.object<IntermediateStorage>(
  {
    s3Location: bedrockAgentS3LocationSchema,
  },
  { additionalProperties: s.json() },
);
