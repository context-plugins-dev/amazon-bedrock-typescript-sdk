import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmznBedrockServiceTier = {
  Priority: "priority",
  Default: "default",
  Flex: "flex",
  Reserved: "reserved",
} as const;
export type XAmznBedrockServiceTier =
  | (typeof XAmznBedrockServiceTier)[keyof typeof XAmznBedrockServiceTier]
  | (string & {});

export const xAmznBedrockServiceTierSchema: EnumSchema<XAmznBedrockServiceTier> =
  s.enumOf<XAmznBedrockServiceTier>(XAmznBedrockServiceTier);
