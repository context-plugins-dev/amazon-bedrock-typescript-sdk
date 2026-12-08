import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockFoundationModelsApiSchema,
  type StatusAmazonBedrockFoundationModelsApi,
} from "./status-amazon-bedrock-foundation-models-api.js";

export type FoundationModelLifecycle = {
  /** Specifies whether a model version is available (ACTIVE) or deprecated (LEGACY. */
  status: StatusAmazonBedrockFoundationModelsApi;
  /** Launch time when the model first becomes available */
  startOfLifeTime?: Date;
  /** Time when the model is no longer available for use */
  endOfLifeTime?: Date;
  /**
   * Time when the model enters legacy state. Models in legacy state can still be used, but users
   * should plan to transition to an Active model before the end of life time
   */
  legacyTime?: Date;
  /**
   * Public extended access portion of the legacy period, when users should expect higher pricing
   */
  publicExtendedAccessTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const foundationModelLifecycleSchema: Schema<FoundationModelLifecycle> =
  s.object<FoundationModelLifecycle>(
    {
      status: statusAmazonBedrockFoundationModelsApiSchema,
      startOfLifeTime: s.optional(s.dateTime()),
      endOfLifeTime: s.optional(s.dateTime()),
      legacyTime: s.optional(s.dateTime()),
      publicExtendedAccessTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
