import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockDataAutomationRuntimeOutputConfiguration = {
  /** S3 uri. */
  s3Uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockDataAutomationRuntimeOutputConfigurationSchema: Schema<BedrockDataAutomationRuntimeOutputConfiguration> =
  s.object<BedrockDataAutomationRuntimeOutputConfiguration>(
    {
      s3Uri: s.string(),
    },
    { additionalProperties: s.json() },
  );
