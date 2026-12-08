import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The guardrail action. */
export const ActionAmazonBedrockConverseApi = {
  Blocked: "BLOCKED",
  None: "NONE",
} as const;
export type ActionAmazonBedrockConverseApi =
  | (typeof ActionAmazonBedrockConverseApi)[keyof typeof ActionAmazonBedrockConverseApi]
  | (string & {});

export const actionAmazonBedrockConverseApiSchema: EnumSchema<ActionAmazonBedrockConverseApi> =
  s.enumOf<ActionAmazonBedrockConverseApi>(ActionAmazonBedrockConverseApi);
