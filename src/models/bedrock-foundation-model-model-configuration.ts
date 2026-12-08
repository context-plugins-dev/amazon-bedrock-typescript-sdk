import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockFoundationModelModelConfiguration = {
  /** The ARN of the Bedrock foundation model. */
  modelArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockFoundationModelModelConfigurationSchema: Schema<BedrockFoundationModelModelConfiguration> =
  s.object<BedrockFoundationModelModelConfiguration>(
    {
      modelArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
