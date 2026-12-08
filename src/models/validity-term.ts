import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidityTerm = {
  /** Describes the agreement duration. */
  agreementDuration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validityTermSchema: Schema<ValidityTerm> = s.object<ValidityTerm>(
  {
    agreementDuration: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
