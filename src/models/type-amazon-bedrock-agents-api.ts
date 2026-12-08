import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The input type. */
export const TypeAmazonBedrockAgentsApi = {
  Text: "TEXT",
  ReturnControl: "RETURN_CONTROL",
} as const;
export type TypeAmazonBedrockAgentsApi =
  | (typeof TypeAmazonBedrockAgentsApi)[keyof typeof TypeAmazonBedrockAgentsApi]
  | (string & {});

export const typeAmazonBedrockAgentsApiSchema: EnumSchema<TypeAmazonBedrockAgentsApi> =
  s.enumOf<TypeAmazonBedrockAgentsApi>(TypeAmazonBedrockAgentsApi);
