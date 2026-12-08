import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The guardrail type. */
export const TypeAmazonBedrockConverseApi = {
  Insults: "INSULTS",
  Hate: "HATE",
  Sexual: "SEXUAL",
  Violence: "VIOLENCE",
  Misconduct: "MISCONDUCT",
  PromptAttack: "PROMPT_ATTACK",
} as const;
export type TypeAmazonBedrockConverseApi =
  | (typeof TypeAmazonBedrockConverseApi)[keyof typeof TypeAmazonBedrockConverseApi]
  | (string & {});

export const typeAmazonBedrockConverseApiSchema: EnumSchema<TypeAmazonBedrockConverseApi> =
  s.enumOf<TypeAmazonBedrockConverseApi>(TypeAmazonBedrockConverseApi);
