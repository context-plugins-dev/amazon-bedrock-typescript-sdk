import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action taken by the guardrail. */
export const ActionAmazonBedrockOperationsApi = {
  Intervened: "INTERVENED",
  None: "NONE",
} as const;
export type ActionAmazonBedrockOperationsApi =
  | (typeof ActionAmazonBedrockOperationsApi)[keyof typeof ActionAmazonBedrockOperationsApi]
  | (string & {});

export const actionAmazonBedrockOperationsApiSchema: EnumSchema<ActionAmazonBedrockOperationsApi> =
  s.enumOf<ActionAmazonBedrockOperationsApi>(ActionAmazonBedrockOperationsApi);
