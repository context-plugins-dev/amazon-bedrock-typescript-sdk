import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Level of detail for streamed content. */
export const LevelAmazonBedrockMemoriesApi = {
  MetadataOnly: "METADATA_ONLY",
  FullContent: "FULL_CONTENT",
} as const;
export type LevelAmazonBedrockMemoriesApi =
  | (typeof LevelAmazonBedrockMemoriesApi)[keyof typeof LevelAmazonBedrockMemoriesApi]
  | (string & {});

export const levelAmazonBedrockMemoriesApiSchema: EnumSchema<LevelAmazonBedrockMemoriesApi> =
  s.enumOf<LevelAmazonBedrockMemoriesApi>(LevelAmazonBedrockMemoriesApi);
