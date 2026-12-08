import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";
import {
  typeImageStandardGenerativeFieldSchema,
  type TypeImageStandardGenerativeField,
} from "./type-image-standard-generative-field.js";

export type ImageStandardGenerativeField = {
  state: State;
  types?: TypeImageStandardGenerativeField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageStandardGenerativeFieldSchema: Schema<ImageStandardGenerativeField> =
  s.object<ImageStandardGenerativeField>(
    {
      state: stateSchema,
      types: s.optional(s.array(s.lazy(() => typeImageStandardGenerativeFieldSchema))),
    },
    { additionalProperties: s.json() },
  );
