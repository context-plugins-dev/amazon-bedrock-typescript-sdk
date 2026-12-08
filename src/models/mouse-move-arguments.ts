import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MouseMoveArguments = {
  /** The target X coordinate on screen. */
  x: number;
  /** The target Y coordinate on screen. */
  y: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mouseMoveArgumentsSchema: Schema<MouseMoveArguments> = s.object<MouseMoveArguments>(
  {
    x: s.int(),
    y: s.int(),
  },
  { additionalProperties: s.json() },
);
