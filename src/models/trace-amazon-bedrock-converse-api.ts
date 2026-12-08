import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The trace behavior for the guardrail. */
export const TraceAmazonBedrockConverseApi = {
  Enabled: "enabled",
  Disabled: "disabled",
  EnabledFull: "enabled_full",
} as const;
export type TraceAmazonBedrockConverseApi =
  | (typeof TraceAmazonBedrockConverseApi)[keyof typeof TraceAmazonBedrockConverseApi]
  | (string & {});

export const traceAmazonBedrockConverseApiSchema: EnumSchema<TraceAmazonBedrockConverseApi> =
  s.enumOf<TraceAmazonBedrockConverseApi>(TraceAmazonBedrockConverseApi);
