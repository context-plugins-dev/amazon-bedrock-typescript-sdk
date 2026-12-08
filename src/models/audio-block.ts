import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioSourceSchema, type AudioSource } from "./audio-source.js";
import { errorBlockSchema, type ErrorBlock } from "./error-block.js";
import {
  formatAmazonBedrockConverseApiSchema,
  type FormatAmazonBedrockConverseApi,
} from "./format-amazon-bedrock-converse-api.js";

export type AudioBlock = {
  /** The format of the audio data, such as MP3, WAV, FLAC, or other supported audio formats. */
  format: FormatAmazonBedrockConverseApi;
  /** Exactly one member is set. */
  source: AudioSource;
  error?: ErrorBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioBlockSchema: Schema<AudioBlock> = s.object<AudioBlock>(
  {
    format: formatAmazonBedrockConverseApiSchema,
    source: audioSourceSchema,
    error: s.optional(s.lazy(() => errorBlockSchema)),
  },
  { additionalProperties: s.json() },
);
