import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SupportTerm = {
  /** Describes the refund policy. */
  refundPolicyDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supportTermSchema: Schema<SupportTerm> = s.object<SupportTerm>(
  {
    refundPolicyDescription: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
