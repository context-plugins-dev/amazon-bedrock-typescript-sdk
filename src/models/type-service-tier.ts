import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the processing tier type used for serving the request. */
export const TypeServiceTier = {
  Priority: "priority",
  Default: "default",
  Flex: "flex",
  Reserved: "reserved",
} as const;
export type TypeServiceTier = (typeof TypeServiceTier)[keyof typeof TypeServiceTier] | (string & {});

export const typeServiceTierSchema: EnumSchema<TypeServiceTier> = s.enumOf<TypeServiceTier>(TypeServiceTier);
