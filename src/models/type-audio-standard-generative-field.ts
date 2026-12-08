import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeAudioStandardGenerativeField = {
  AudioSummary: "AUDIO_SUMMARY",
  Iab: "IAB",
  TopicSummary: "TOPIC_SUMMARY",
} as const;
export type TypeAudioStandardGenerativeField =
  | (typeof TypeAudioStandardGenerativeField)[keyof typeof TypeAudioStandardGenerativeField]
  | (string & {});

export const typeAudioStandardGenerativeFieldSchema: EnumSchema<TypeAudioStandardGenerativeField> =
  s.enumOf<TypeAudioStandardGenerativeField>(TypeAudioStandardGenerativeField);
