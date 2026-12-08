import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jpegSchema, type Jpeg } from "./jpeg.js";
import { movSchema, type Mov } from "./mov.js";
import { mp4Schema, type Mp4 } from "./mp4.js";
import { pngSchema, type Png } from "./png.js";

export type ModalityRoutingConfiguration = {
  jpeg?: Jpeg;
  png?: Png;
  mp4?: Mp4;
  mov?: Mov;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modalityRoutingConfigurationSchema: Schema<ModalityRoutingConfiguration> =
  s.object<ModalityRoutingConfiguration>(
    {
      jpeg: s.optional(s.lazy(() => jpegSchema)),
      png: s.optional(s.lazy(() => pngSchema)),
      mp4: s.optional(s.lazy(() => mp4Schema)),
      mov: s.optional(s.lazy(() => movSchema)),
    },
    { additionalProperties: s.json() },
  );
