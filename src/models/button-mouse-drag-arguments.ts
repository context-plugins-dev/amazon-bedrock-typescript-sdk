import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The mouse button to use for the drag. Defaults to LEFT. */
export const ButtonMouseDragArguments = {
  Left: "LEFT",
  Right: "RIGHT",
  Middle: "MIDDLE",
} as const;
export type ButtonMouseDragArguments =
  | (typeof ButtonMouseDragArguments)[keyof typeof ButtonMouseDragArguments]
  | (string & {});

export const buttonMouseDragArgumentsSchema: EnumSchema<ButtonMouseDragArguments> =
  s.enumOf<ButtonMouseDragArguments>(ButtonMouseDragArguments);
