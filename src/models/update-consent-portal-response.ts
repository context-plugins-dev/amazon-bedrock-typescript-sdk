import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { consentPortalIdpConfigSchema, type ConsentPortalIdpConfig } from "./consent-portal-idp-config.js";
import { consentPortalSourceSchema, type ConsentPortalSource } from "./consent-portal-source.js";
import {
  statusAmazonBedrockIdentitiesApiSchema,
  type StatusAmazonBedrockIdentitiesApi,
} from "./status-amazon-bedrock-identities-api.js";

export type UpdateConsentPortalResponse = {
  /** The resources served by the consent portal. */
  sources: ConsentPortalSource[];
  /** The Amazon Resource Name (ARN) of the consent portal. */
  consentPortalArn: string;
  /** The unique identifier of the consent portal. */
  consentPortalId: string;
  /** The timestamp for when the consent portal was created. */
  createdAt: string;
  /** The description of the consent portal. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that the consent portal assumes to access the
   * resources defined in its sources.
   */
  executionRoleArn: string;
  idpConfig: ConsentPortalIdpConfig;
  /** The name of the consent portal. */
  name: string;
  /** The URL used to access the consent portal. */
  portalUrl?: string;
  /** The current status of the consent portal. */
  status: StatusAmazonBedrockIdentitiesApi;
  /**
   * A message that provides additional information about the current status of the consent portal.
   */
  statusReason?: string;
  /** The timestamp for when the consent portal was last updated. */
  updatedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConsentPortalResponseSchema: Schema<UpdateConsentPortalResponse> =
  s.object<UpdateConsentPortalResponse>(
    {
      sources: s.array(s.lazy(() => consentPortalSourceSchema)),
      consentPortalArn: s.string(),
      consentPortalId: s.string(),
      createdAt: s.string(),
      description: s.optional(s.string()),
      executionRoleArn: s.string(),
      idpConfig: consentPortalIdpConfigSchema,
      name: s.string(),
      portalUrl: s.optional(s.string()),
      status: statusAmazonBedrockIdentitiesApiSchema,
      statusReason: s.optional(s.string()),
      updatedAt: s.string(),
    },
    { additionalProperties: s.json() },
  );
