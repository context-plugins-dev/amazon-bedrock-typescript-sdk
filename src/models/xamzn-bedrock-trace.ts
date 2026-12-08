import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmznBedrockTrace = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  EnabledFull: "ENABLED_FULL",
} as const;
export type XAmznBedrockTrace = (typeof XAmznBedrockTrace)[keyof typeof XAmznBedrockTrace] | (string & {});

export const xAmznBedrockTraceSchema: EnumSchema<XAmznBedrockTrace> =
  s.enumOf<XAmznBedrockTrace>(XAmznBedrockTrace);
