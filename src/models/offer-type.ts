import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OfferType = {
  All: "ALL",
  Public: "PUBLIC",
} as const;
export type OfferType = (typeof OfferType)[keyof typeof OfferType] | (string & {});

export const offerTypeSchema: EnumSchema<OfferType> = s.enumOf<OfferType>(OfferType);
