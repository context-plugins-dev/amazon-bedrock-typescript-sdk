import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";

export type DocumentOutputAdditionalFileFormat = {
  state: State;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentOutputAdditionalFileFormatSchema: Schema<DocumentOutputAdditionalFileFormat> =
  s.object<DocumentOutputAdditionalFileFormat>(
    {
      state: stateSchema,
    },
    { additionalProperties: s.json() },
  );
