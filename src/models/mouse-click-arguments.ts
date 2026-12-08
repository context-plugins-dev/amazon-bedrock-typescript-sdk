import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buttonSchema, type Button } from "./button.js";

export type MouseClickArguments = {
  /** The X coordinate on screen where the click occurs. */
  x: number;
  /** The Y coordinate on screen where the click occurs. */
  y: number;
  /** The mouse button to use. Defaults to LEFT. */
  button?: Button;
  /** The number of clicks to perform. Valid range: 1–10. Defaults to 1. */
  clickCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mouseClickArgumentsSchema: Schema<MouseClickArguments> = s.object<MouseClickArguments>(
  {
    x: s.int(),
    y: s.int(),
    button: s.optional(s.lazy(() => buttonSchema)),
    clickCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
