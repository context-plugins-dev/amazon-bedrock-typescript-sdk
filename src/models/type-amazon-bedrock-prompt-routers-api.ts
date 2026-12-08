import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The router's type. */
export const TypeAmazonBedrockPromptRoutersApi = {
  Custom: "custom",
  Default: "default",
} as const;
export type TypeAmazonBedrockPromptRoutersApi =
  | (typeof TypeAmazonBedrockPromptRoutersApi)[keyof typeof TypeAmazonBedrockPromptRoutersApi]
  | (string & {});

export const typeAmazonBedrockPromptRoutersApiSchema: EnumSchema<TypeAmazonBedrockPromptRoutersApi> =
  s.enumOf<TypeAmazonBedrockPromptRoutersApi>(TypeAmazonBedrockPromptRoutersApi);
