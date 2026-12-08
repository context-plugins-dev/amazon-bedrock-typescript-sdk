import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchModelEntrySchema, type MatchModelEntry } from "./match-model-entry.js";

export type MatchModels = {
  /**
   * A list of model entries. The condition is met if the requested model matches any of the
   * entries.
   */
  anyOf: MatchModelEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchModelsSchema: Schema<MatchModels> = s.object<MatchModels>(
  {
    anyOf: s.array(s.lazy(() => matchModelEntrySchema)),
  },
  { additionalProperties: s.json() },
);
