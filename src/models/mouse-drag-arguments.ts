import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buttonMouseDragArgumentsSchema,
  type ButtonMouseDragArguments,
} from "./button-mouse-drag-arguments.js";

export type MouseDragArguments = {
  /** The ending X coordinate for the drag. */
  endX: number;
  /** The ending Y coordinate for the drag. */
  endY: number;
  /** The starting X coordinate for the drag. */
  startX: number;
  /** The starting Y coordinate for the drag. */
  startY: number;
  /** The mouse button to use for the drag. Defaults to LEFT. */
  button?: ButtonMouseDragArguments;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mouseDragArgumentsSchema: Schema<MouseDragArguments> = s.object<MouseDragArguments>(
  {
    endX: s.int(),
    endY: s.int(),
    startX: s.int(),
    startY: s.int(),
    button: s.optional(s.lazy(() => buttonMouseDragArgumentsSchema)),
  },
  { additionalProperties: s.json() },
);
