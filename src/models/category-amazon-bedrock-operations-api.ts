import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The content filter category to evaluate. */
export const CategoryAmazonBedrockOperationsApi = {
  Violence: "VIOLENCE",
  Hate: "HATE",
  Sexual: "SEXUAL",
  Misconduct: "MISCONDUCT",
  Insults: "INSULTS",
} as const;
export type CategoryAmazonBedrockOperationsApi =
  | (typeof CategoryAmazonBedrockOperationsApi)[keyof typeof CategoryAmazonBedrockOperationsApi]
  | (string & {});

export const categoryAmazonBedrockOperationsApiSchema: EnumSchema<CategoryAmazonBedrockOperationsApi> =
  s.enumOf<CategoryAmazonBedrockOperationsApi>(CategoryAmazonBedrockOperationsApi);
