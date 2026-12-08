import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchPrincipalEntrySchema, type MatchPrincipalEntry } from "./match-principal-entry.js";

export type MatchPrincipals = {
  /**
   * A list of principal entries. The condition is met if any of the entries match the caller's
   * identity.
   */
  anyOf: MatchPrincipalEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchPrincipalsSchema: Schema<MatchPrincipals> = s.object<MatchPrincipals>(
  {
    anyOf: s.array(s.lazy(() => matchPrincipalEntrySchema)),
  },
  { additionalProperties: s.json() },
);
