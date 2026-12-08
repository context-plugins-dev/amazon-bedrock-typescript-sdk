import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { consentPortalIdpConfigSchema, type ConsentPortalIdpConfig } from "./consent-portal-idp-config.js";

export type IdentitiesUpdateConsentPortalRequest = {
  /**
   * The identifier of the consent portal. You can specify either the consent portal ID or its
   * Amazon Resource Name (ARN).
   */
  consentPortalIdentifier: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that the consent portal assumes to access the
   * resources defined in its sources.
   */
  executionRoleArn?: string;
  idpConfig?: ConsentPortalIdpConfig;
  /** The description of the consent portal. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesUpdateConsentPortalRequestSchema: Schema<IdentitiesUpdateConsentPortalRequest> =
  s.object<IdentitiesUpdateConsentPortalRequest>(
    {
      consentPortalIdentifier: s.string(),
      executionRoleArn: s.optional(s.string()),
      idpConfig: s.optional(s.lazy(() => consentPortalIdpConfigSchema)),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
