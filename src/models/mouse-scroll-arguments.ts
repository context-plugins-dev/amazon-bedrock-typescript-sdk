import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MouseScrollArguments = {
  /** The X coordinate on screen where the scroll occurs. */
  x: number;
  /** The Y coordinate on screen where the scroll occurs. */
  y: number;
  /** The horizontal scroll delta. Valid range: -1000 to 1000. */
  deltaX?: number;
  /** The vertical scroll delta. Valid range: -1000 to 1000. Negative values scroll down. */
  deltaY?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mouseScrollArgumentsSchema: Schema<MouseScrollArguments> = s.object<MouseScrollArguments>(
  {
    x: s.int(),
    y: s.int(),
    deltaX: s.optional(s.int()),
    deltaY: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
