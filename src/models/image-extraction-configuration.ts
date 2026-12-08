import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageExtractionStatusSchema, type ImageExtractionStatus } from "./image-extraction-status.js";

export type ImageExtractionConfiguration = {
  /** Whether image extraction is enabled or disabled. */
  imageExtractionStatus: ImageExtractionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageExtractionConfigurationSchema: Schema<ImageExtractionConfiguration> =
  s.object<ImageExtractionConfiguration>(
    {
      imageExtractionStatus: imageExtractionStatusSchema,
    },
    { additionalProperties: s.json() },
  );
