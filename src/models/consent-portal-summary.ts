import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { consentPortalSourceSchema, type ConsentPortalSource } from "./consent-portal-source.js";
import {
  statusAmazonBedrockIdentitiesApiSchema,
  type StatusAmazonBedrockIdentitiesApi,
} from "./status-amazon-bedrock-identities-api.js";

export type ConsentPortalSummary = {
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
  /** The name of the consent portal. */
  name: string;
  /** The URL used to access the consent portal. */
  portalUrl?: string;
  /** The current status of the consent portal. */
  status: StatusAmazonBedrockIdentitiesApi;
  /** The timestamp for when the consent portal was last updated. */
  updatedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const consentPortalSummarySchema: Schema<ConsentPortalSummary> = s.object<ConsentPortalSummary>(
  {
    sources: s.array(s.lazy(() => consentPortalSourceSchema)),
    consentPortalArn: s.string(),
    consentPortalId: s.string(),
    createdAt: s.string(),
    description: s.optional(s.string()),
    name: s.string(),
    portalUrl: s.optional(s.string()),
    status: statusAmazonBedrockIdentitiesApiSchema,
    updatedAt: s.string(),
  },
  { additionalProperties: s.json() },
);
