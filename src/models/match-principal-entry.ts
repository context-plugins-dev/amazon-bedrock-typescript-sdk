import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iamPrincipalSchema, type IamPrincipal } from "./iam-principal.js";

/** Exactly one member is set. */
export type MatchPrincipalEntry = {
  iamPrincipal?: IamPrincipal;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchPrincipalEntrySchema: Schema<MatchPrincipalEntry> = s.object<MatchPrincipalEntry>(
  {
    iamPrincipal: s.optional(s.lazy(() => iamPrincipalSchema)),
  },
  { additionalProperties: s.json() },
);
