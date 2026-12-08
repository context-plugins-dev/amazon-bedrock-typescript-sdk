import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The search type for the Model Context Protocol gateway. This field specifies how the gateway
 * handles search operations.
 */
export const SearchType = {
  Semantic: "SEMANTIC",
} as const;
export type SearchType = (typeof SearchType)[keyof typeof SearchType] | (string & {});

export const searchTypeSchema: EnumSchema<SearchType> = s.enumOf<SearchType>(SearchType);
