import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";
import {
  typeVideoStandardGenerativeFieldSchema,
  type TypeVideoStandardGenerativeField,
} from "./type-video-standard-generative-field.js";

export type VideoStandardGenerativeField = {
  state: State;
  types?: TypeVideoStandardGenerativeField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoStandardGenerativeFieldSchema: Schema<VideoStandardGenerativeField> =
  s.object<VideoStandardGenerativeField>(
    {
      state: stateSchema,
      types: s.optional(s.array(s.lazy(() => typeVideoStandardGenerativeFieldSchema))),
    },
    { additionalProperties: s.json() },
  );
