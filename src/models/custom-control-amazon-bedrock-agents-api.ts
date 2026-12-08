import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * To return the action group invocation results directly in the InvokeInlineAgent response, specify
 * RETURN_CONTROL.
 */
export const CustomControlAmazonBedrockAgentsApi = {
  ReturnControl: "RETURN_CONTROL",
} as const;
export type CustomControlAmazonBedrockAgentsApi =
  | (typeof CustomControlAmazonBedrockAgentsApi)[keyof typeof CustomControlAmazonBedrockAgentsApi]
  | (string & {});

export const customControlAmazonBedrockAgentsApiSchema: EnumSchema<CustomControlAmazonBedrockAgentsApi> =
  s.enumOf<CustomControlAmazonBedrockAgentsApi>(CustomControlAmazonBedrockAgentsApi);
