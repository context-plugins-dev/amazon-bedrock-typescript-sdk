import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import {
  typeAmazonBedrockSessionsApiSchema,
  type TypeAmazonBedrockSessionsApi,
} from "./type-amazon-bedrock-sessions-api.js";

export type BrowserEnterprisePolicy = {
  /** Exactly one member is set. */
  location: ResourceLocation;
  /** The enterprise policy type. See BrowserEnterprisePolicyType. */
  type?: TypeAmazonBedrockSessionsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browserEnterprisePolicySchema: Schema<BrowserEnterprisePolicy> =
  s.object<BrowserEnterprisePolicy>(
    {
      location: resourceLocationSchema,
      type: s.optional(s.lazy(() => typeAmazonBedrockSessionsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
