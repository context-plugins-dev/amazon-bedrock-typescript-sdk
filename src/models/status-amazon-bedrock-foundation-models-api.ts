import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether a model version is available (ACTIVE) or deprecated (LEGACY. */
export const StatusAmazonBedrockFoundationModelsApi = {
  Active: "ACTIVE",
  Legacy: "LEGACY",
} as const;
export type StatusAmazonBedrockFoundationModelsApi =
  | (typeof StatusAmazonBedrockFoundationModelsApi)[keyof typeof StatusAmazonBedrockFoundationModelsApi]
  | (string & {});

export const statusAmazonBedrockFoundationModelsApiSchema: EnumSchema<StatusAmazonBedrockFoundationModelsApi> =
  s.enumOf<StatusAmazonBedrockFoundationModelsApi>(StatusAmazonBedrockFoundationModelsApi);
