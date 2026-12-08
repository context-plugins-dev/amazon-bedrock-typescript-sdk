import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of browser enterprise policy. Available values are MANAGED and RECOMMENDED. */
export const TypeAmazonBedrockBrowsersApi = {
  Managed: "MANAGED",
  Recommended: "RECOMMENDED",
} as const;
export type TypeAmazonBedrockBrowsersApi =
  | (typeof TypeAmazonBedrockBrowsersApi)[keyof typeof TypeAmazonBedrockBrowsersApi]
  | (string & {});

export const typeAmazonBedrockBrowsersApiSchema: EnumSchema<TypeAmazonBedrockBrowsersApi> =
  s.enumOf<TypeAmazonBedrockBrowsersApi>(TypeAmazonBedrockBrowsersApi);
