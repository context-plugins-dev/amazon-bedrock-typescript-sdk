import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";

export type ImageBoundingBox = {
  state: State;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageBoundingBoxSchema: Schema<ImageBoundingBox> = s.object<ImageBoundingBox>(
  {
    state: stateSchema,
  },
  { additionalProperties: s.json() },
);
