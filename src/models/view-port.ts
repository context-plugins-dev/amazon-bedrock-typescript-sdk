import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ViewPort = {
  /**
   * The width of the viewport in pixels. This value determines the horizontal dimension of the
   * visible area. Valid values range from 800 to 1920 pixels.
   */
  width: number;
  /**
   * The height of the viewport in pixels. This value determines the vertical dimension of the
   * visible area. Valid values range from 600 to 1080 pixels.
   */
  height: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const viewPortSchema: Schema<ViewPort> = s.object<ViewPort>(
  {
    width: s.int(),
    height: s.int(),
  },
  { additionalProperties: s.json() },
);
