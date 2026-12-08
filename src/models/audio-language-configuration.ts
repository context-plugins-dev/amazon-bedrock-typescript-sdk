import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  generativeOutputLanguageSchema,
  type GenerativeOutputLanguage,
} from "./generative-output-language.js";
import { inputLanguageSchema, type InputLanguage } from "./input-language.js";

export type AudioLanguageConfiguration = {
  inputLanguages?: InputLanguage[];
  generativeOutputLanguage?: GenerativeOutputLanguage;
  /** Enable multiple language identification in audio */
  identifyMultipleLanguages?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioLanguageConfigurationSchema: Schema<AudioLanguageConfiguration> =
  s.object<AudioLanguageConfiguration>(
    {
      inputLanguages: s.optional(s.array(s.lazy(() => inputLanguageSchema))),
      generativeOutputLanguage: s.optional(s.lazy(() => generativeOutputLanguageSchema)),
      identifyMultipleLanguages: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
