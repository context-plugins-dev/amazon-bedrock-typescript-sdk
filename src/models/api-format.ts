import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The API format to use when calling the Bedrock provider. */
export const ApiFormat = {
  ConverseStream: "converse_stream",
  Responses: "responses",
  ChatCompletions: "chat_completions",
} as const;
export type ApiFormat = (typeof ApiFormat)[keyof typeof ApiFormat] | (string & {});

export const apiFormatSchema: EnumSchema<ApiFormat> = s.enumOf<ApiFormat>(ApiFormat);
