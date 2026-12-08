import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The summary's type. */
export const TypePromptRouterSummary = {
  Custom: "custom",
  Default: "default",
} as const;
export type TypePromptRouterSummary =
  | (typeof TypePromptRouterSummary)[keyof typeof TypePromptRouterSummary]
  | (string & {});

export const typePromptRouterSummarySchema: EnumSchema<TypePromptRouterSummary> =
  s.enumOf<TypePromptRouterSummary>(TypePromptRouterSummary);
