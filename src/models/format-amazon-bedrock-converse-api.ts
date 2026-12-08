import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the audio data, such as MP3, WAV, FLAC, or other supported audio formats. */
export const FormatAmazonBedrockConverseApi = {
  Mp3: "mp3",
  Opus: "opus",
  Wav: "wav",
  Aac: "aac",
  Flac: "flac",
  Mp4: "mp4",
  Ogg: "ogg",
  Mkv: "mkv",
  Mka: "mka",
  XAac: "x-aac",
  M4A: "m4a",
  Mpeg: "mpeg",
  Mpga: "mpga",
  Pcm: "pcm",
  Webm: "webm",
} as const;
export type FormatAmazonBedrockConverseApi =
  | (typeof FormatAmazonBedrockConverseApi)[keyof typeof FormatAmazonBedrockConverseApi]
  | (string & {});

export const formatAmazonBedrockConverseApiSchema: EnumSchema<FormatAmazonBedrockConverseApi> =
  s.enumOf<FormatAmazonBedrockConverseApi>(FormatAmazonBedrockConverseApi);
