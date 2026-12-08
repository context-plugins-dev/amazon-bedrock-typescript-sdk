import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";
import {
  typeVideoExtractionCategorySchema,
  type TypeVideoExtractionCategory,
} from "./type-video-extraction-category.js";

export type VideoExtractionCategory = {
  state: State;
  types?: TypeVideoExtractionCategory[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoExtractionCategorySchema: Schema<VideoExtractionCategory> =
  s.object<VideoExtractionCategory>(
    {
      state: stateSchema,
      types: s.optional(s.array(s.lazy(() => typeVideoExtractionCategorySchema))),
    },
    { additionalProperties: s.json() },
  );
