import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { consentPortalSummarySchema, type ConsentPortalSummary } from "./consent-portal-summary.js";

export type ListConsentPortalsResponse = {
  /** The list of consent portals. */
  consentPortals: ConsentPortalSummary[];
  /**
   * The token to use in a subsequent request to retrieve the next page of results. This value is
   * null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConsentPortalsResponseSchema: Schema<ListConsentPortalsResponse> =
  s.object<ListConsentPortalsResponse>(
    {
      consentPortals: s.array(s.lazy(() => consentPortalSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
