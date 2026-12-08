import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";
import {
  typeImageExtractionCategorySchema,
  type TypeImageExtractionCategory,
} from "./type-image-extraction-category.js";

export type ImageExtractionCategory = {
  state: State;
  types?: TypeImageExtractionCategory[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageExtractionCategorySchema: Schema<ImageExtractionCategory> =
  s.object<ImageExtractionCategory>(
    {
      state: stateSchema,
      types: s.optional(s.array(s.lazy(() => typeImageExtractionCategorySchema))),
    },
    { additionalProperties: s.json() },
  );
