import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeAmazonBedrockBlueprintsApi = {
  Document: "DOCUMENT",
  Image: "IMAGE",
  Audio: "AUDIO",
  Video: "VIDEO",
} as const;
export type TypeAmazonBedrockBlueprintsApi =
  | (typeof TypeAmazonBedrockBlueprintsApi)[keyof typeof TypeAmazonBedrockBlueprintsApi]
  | (string & {});

export const typeAmazonBedrockBlueprintsApiSchema: EnumSchema<TypeAmazonBedrockBlueprintsApi> =
  s.enumOf<TypeAmazonBedrockBlueprintsApi>(TypeAmazonBedrockBlueprintsApi);
