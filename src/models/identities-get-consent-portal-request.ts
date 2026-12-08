import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesGetConsentPortalRequest = {
  /**
   * The identifier of the consent portal. You can specify either the consent portal ID or its
   * Amazon Resource Name (ARN).
   */
  consentPortalIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesGetConsentPortalRequestSchema: Schema<IdentitiesGetConsentPortalRequest> =
  s.object<IdentitiesGetConsentPortalRequest>(
    {
      consentPortalIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
