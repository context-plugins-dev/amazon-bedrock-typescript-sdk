import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";
import {
  typeAudioStandardGenerativeFieldSchema,
  type TypeAudioStandardGenerativeField,
} from "./type-audio-standard-generative-field.js";

export type AudioStandardGenerativeField = {
  state: State;
  types?: TypeAudioStandardGenerativeField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioStandardGenerativeFieldSchema: Schema<AudioStandardGenerativeField> =
  s.object<AudioStandardGenerativeField>(
    {
      state: stateSchema,
      types: s.optional(s.array(s.lazy(() => typeAudioStandardGenerativeFieldSchema))),
    },
    { additionalProperties: s.json() },
  );
