import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of prompt template to use. */
export const TemplateTypeAmazonBedrockPromptsApi = {
  Text: "TEXT",
  Chat: "CHAT",
} as const;
export type TemplateTypeAmazonBedrockPromptsApi =
  | (typeof TemplateTypeAmazonBedrockPromptsApi)[keyof typeof TemplateTypeAmazonBedrockPromptsApi]
  | (string & {});

export const templateTypeAmazonBedrockPromptsApiSchema: EnumSchema<TemplateTypeAmazonBedrockPromptsApi> =
  s.enumOf<TemplateTypeAmazonBedrockPromptsApi>(TemplateTypeAmazonBedrockPromptsApi);
