import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LegalTerm = {
  /** URL to the legal term document. */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const legalTermSchema: Schema<LegalTerm> = s.object<LegalTerm>(
  {
    url: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
