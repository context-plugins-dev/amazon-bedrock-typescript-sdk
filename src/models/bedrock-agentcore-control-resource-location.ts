import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlS3LocationSchema,
  type BedrockAgentcoreControlS3Location,
} from "./bedrock-agentcore-control-s3-location.js";

/** Exactly one member is set. */
export type BedrockAgentcoreControlResourceLocation = {
  s3?: BedrockAgentcoreControlS3Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlResourceLocationSchema: Schema<BedrockAgentcoreControlResourceLocation> =
  s.object<BedrockAgentcoreControlResourceLocation>(
    {
      s3: s.optional(s.lazy(() => bedrockAgentcoreControlS3LocationSchema)),
    },
    { additionalProperties: s.json() },
  );
