import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetProcessingConfigurationSchema,
  type AssetProcessingConfiguration,
} from "./asset-processing-configuration.js";

export type BedrockDataAutomationRuntimeInputConfiguration = {
  /** S3 uri. */
  s3Uri: string;
  assetProcessingConfiguration?: AssetProcessingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockDataAutomationRuntimeInputConfigurationSchema: Schema<BedrockDataAutomationRuntimeInputConfiguration> =
  s.object<BedrockDataAutomationRuntimeInputConfiguration>(
    {
      s3Uri: s.string(),
      assetProcessingConfiguration: s.optional(s.lazy(() => assetProcessingConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
