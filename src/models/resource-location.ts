import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreS3LocationSchema,
  type BedrockAgentcoreS3Location,
} from "./bedrock-agentcore-s3-location.js";

/** Exactly one member is set. */
export type ResourceLocation = {
  s3?: BedrockAgentcoreS3Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceLocationSchema: Schema<ResourceLocation> = s.object<ResourceLocation>(
  {
    s3: s.optional(s.lazy(() => bedrockAgentcoreS3LocationSchema)),
  },
  { additionalProperties: s.json() },
);
