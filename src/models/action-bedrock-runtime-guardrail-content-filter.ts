import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The guardrail action. */
export const ActionBedrockRuntimeGuardrailContentFilter = {
  Blocked: "BLOCKED",
  None: "NONE",
} as const;
export type ActionBedrockRuntimeGuardrailContentFilter =
  | (typeof ActionBedrockRuntimeGuardrailContentFilter)[keyof typeof ActionBedrockRuntimeGuardrailContentFilter]
  | (string & {});

export const actionBedrockRuntimeGuardrailContentFilterSchema: EnumSchema<ActionBedrockRuntimeGuardrailContentFilter> =
  s.enumOf<ActionBedrockRuntimeGuardrailContentFilter>(ActionBedrockRuntimeGuardrailContentFilter);
