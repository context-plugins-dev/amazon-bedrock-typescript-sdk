import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offerSchema, type Offer } from "./offer.js";

export type ListFoundationModelAgreementOffersResponse = {
  /** Model Id of the foundation model. */
  modelId: string;
  /** List of the offers associated with the specified model. */
  offers: Offer[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFoundationModelAgreementOffersResponseSchema: Schema<ListFoundationModelAgreementOffersResponse> =
  s.object<ListFoundationModelAgreementOffersResponse>(
    {
      modelId: s.string(),
      offers: s.array(s.lazy(() => offerSchema)),
    },
    { additionalProperties: s.json() },
  );
