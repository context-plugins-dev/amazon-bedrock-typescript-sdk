import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchModelsSchema, type MatchModels } from "./match-models.js";
import { matchPathsSchema, type MatchPaths } from "./match-paths.js";
import { matchPrincipalsSchema, type MatchPrincipals } from "./match-principals.js";

/** Exactly one member is set. */
export type Condition = {
  matchPrincipals?: MatchPrincipals;
  matchPaths?: MatchPaths;
  matchModels?: MatchModels;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionSchema: Schema<Condition> = s.object<Condition>(
  {
    matchPrincipals: s.optional(s.lazy(() => matchPrincipalsSchema)),
    matchPaths: s.optional(s.lazy(() => matchPathsSchema)),
    matchModels: s.optional(s.lazy(() => matchModelsSchema)),
  },
  { additionalProperties: s.json() },
);
