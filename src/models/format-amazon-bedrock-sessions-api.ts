import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The image format for the screenshot. Defaults to PNG. */
export const FormatAmazonBedrockSessionsApi = {
  Png: "PNG",
} as const;
export type FormatAmazonBedrockSessionsApi =
  | (typeof FormatAmazonBedrockSessionsApi)[keyof typeof FormatAmazonBedrockSessionsApi]
  | (string & {});

export const formatAmazonBedrockSessionsApiSchema: EnumSchema<FormatAmazonBedrockSessionsApi> =
  s.enumOf<FormatAmazonBedrockSessionsApi>(FormatAmazonBedrockSessionsApi);
