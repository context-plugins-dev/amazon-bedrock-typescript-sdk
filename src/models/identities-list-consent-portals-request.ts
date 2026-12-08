import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesListConsentPortalsRequest = {
  /** The maximum number of consent portals to return in a single call. */
  maxResults?: number;
  /**
   * A token to retrieve the next page of results. Use the value returned in a previous response to
   * request the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesListConsentPortalsRequestSchema: Schema<IdentitiesListConsentPortalsRequest> =
  s.object<IdentitiesListConsentPortalsRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
