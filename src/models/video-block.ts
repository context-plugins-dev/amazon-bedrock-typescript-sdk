import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatVideoBlockSchema, type FormatVideoBlock } from "./format-video-block.js";
import { videoSourceSchema, type VideoSource } from "./video-source.js";

export type VideoBlock = {
  /** The block's format. */
  format: FormatVideoBlock;
  /** Exactly one member is set. */
  source: VideoSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoBlockSchema: Schema<VideoBlock> = s.object<VideoBlock>(
  {
    format: formatVideoBlockSchema,
    source: videoSourceSchema,
  },
  { additionalProperties: s.json() },
);
