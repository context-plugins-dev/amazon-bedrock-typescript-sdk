import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  videoAssetProcessingConfigurationSchema,
  type VideoAssetProcessingConfiguration,
} from "./video-asset-processing-configuration.js";

export type AssetProcessingConfiguration = {
  video?: VideoAssetProcessingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetProcessingConfigurationSchema: Schema<AssetProcessingConfiguration> =
  s.object<AssetProcessingConfiguration>(
    {
      video: s.optional(s.lazy(() => videoAssetProcessingConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
