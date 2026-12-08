import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MatchPaths = {
  /**
   * A list of path patterns. The condition is met if the request path matches any of the patterns.
   */
  anyOf: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchPathsSchema: Schema<MatchPaths> = s.object<MatchPaths>(
  {
    anyOf: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
