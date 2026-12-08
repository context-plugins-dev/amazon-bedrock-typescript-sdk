import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SpecificToolChoice = {
  /** The name of the tool that the model must request. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const specificToolChoiceSchema: Schema<SpecificToolChoice> = s.object<SpecificToolChoice>(
  {
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
