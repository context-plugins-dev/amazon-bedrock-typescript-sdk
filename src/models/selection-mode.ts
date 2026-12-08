import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to consider all metadata when reranking, or only the metadata that you select.
 * If you specify SELECTIVE, include the selectiveModeConfiguration field.
 */
export const SelectionMode = {
  Selective: "SELECTIVE",
  All: "ALL",
} as const;
export type SelectionMode = (typeof SelectionMode)[keyof typeof SelectionMode] | (string & {});

export const selectionModeSchema: EnumSchema<SelectionMode> = s.enumOf<SelectionMode>(SelectionMode);
