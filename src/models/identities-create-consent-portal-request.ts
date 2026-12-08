import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { consentPortalIdpConfigSchema, type ConsentPortalIdpConfig } from "./consent-portal-idp-config.js";
import { consentPortalSourceSchema, type ConsentPortalSource } from "./consent-portal-source.js";

export type IdentitiesCreateConsentPortalRequest = {
  /**
   * The Amazon Resource Name (ARN) of the IAM role that the consent portal assumes to access the
   * resources defined in its sources.
   */
  executionRoleArn: string;
  idpConfig: ConsentPortalIdpConfig;
  /** The name of the consent portal. The name must be unique within your account. */
  name: string;
  /**
   * The resources served by the consent portal. Currently, we only support type agentcore-gateway.
   */
  sources: ConsentPortalSource[];
  /** The description of the consent portal. */
  description?: string;
  /**
   * A map of tag keys and values to assign to the consent portal. Tags enable you to categorize
   * your resources in different ways, for example, by purpose, owner, or environment.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesCreateConsentPortalRequestSchema: Schema<IdentitiesCreateConsentPortalRequest> =
  s.object<IdentitiesCreateConsentPortalRequest>(
    {
      executionRoleArn: s.string(),
      idpConfig: consentPortalIdpConfigSchema,
      name: s.string(),
      sources: s.array(s.lazy(() => consentPortalSourceSchema)),
      description: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
