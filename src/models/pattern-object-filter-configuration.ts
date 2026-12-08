import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { patternObjectFilterSchema, type PatternObjectFilter } from "./pattern-object-filter.js";

export type PatternObjectFilterConfiguration = {
  /**
   * The configuration of specific filters applied to your data source content. You can filter out
   * or include certain content.
   */
  filters: PatternObjectFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const patternObjectFilterConfigurationSchema: Schema<PatternObjectFilterConfiguration> =
  s.object<PatternObjectFilterConfiguration>(
    {
      filters: s.array(s.lazy(() => patternObjectFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
