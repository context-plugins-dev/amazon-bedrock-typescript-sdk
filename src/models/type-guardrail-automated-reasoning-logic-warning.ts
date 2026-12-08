import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The category of the detected logical issue, such as statements that are always true or always
 * false.
 */
export const TypeGuardrailAutomatedReasoningLogicWarning = {
  AlwaysFalse: "ALWAYS_FALSE",
  AlwaysTrue: "ALWAYS_TRUE",
} as const;
export type TypeGuardrailAutomatedReasoningLogicWarning =
  | (typeof TypeGuardrailAutomatedReasoningLogicWarning)[keyof typeof TypeGuardrailAutomatedReasoningLogicWarning]
  | (string & {});

export const typeGuardrailAutomatedReasoningLogicWarningSchema: EnumSchema<TypeGuardrailAutomatedReasoningLogicWarning> =
  s.enumOf<TypeGuardrailAutomatedReasoningLogicWarning>(TypeGuardrailAutomatedReasoningLogicWarning);
