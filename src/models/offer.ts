import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { termDetailsSchema, type TermDetails } from "./term-details.js";

export type Offer = {
  /** Offer Id for a model offer. */
  offerId?: string;
  /** Offer token. */
  offerToken: string;
  termDetails: TermDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offerSchema: Schema<Offer> = s.object<Offer>(
  {
    offerId: s.optional(s.string()),
    offerToken: s.string(),
    termDetails: termDetailsSchema,
  },
  { additionalProperties: s.json() },
);
