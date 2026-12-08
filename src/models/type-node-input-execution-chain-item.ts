import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of execution chain item. Supported values are Iterator and Loop. */
export const TypeNodeInputExecutionChainItem = {
  Iterator: "Iterator",
  Loop: "Loop",
} as const;
export type TypeNodeInputExecutionChainItem =
  | (typeof TypeNodeInputExecutionChainItem)[keyof typeof TypeNodeInputExecutionChainItem]
  | (string & {});

export const typeNodeInputExecutionChainItemSchema: EnumSchema<TypeNodeInputExecutionChainItem> =
  s.enumOf<TypeNodeInputExecutionChainItem>(TypeNodeInputExecutionChainItem);
