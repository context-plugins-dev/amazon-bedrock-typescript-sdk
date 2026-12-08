import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";

export type DocumentStandardGenerativeField = {
  state: State;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentStandardGenerativeFieldSchema: Schema<DocumentStandardGenerativeField> =
  s.object<DocumentStandardGenerativeField>(
    {
      state: stateSchema,
    },
    { additionalProperties: s.json() },
  );
