import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlResourceLocationSchema,
  type BedrockAgentcoreControlResourceLocation,
} from "./bedrock-agentcore-control-resource-location.js";
import {
  typeAmazonBedrockBrowsersApiSchema,
  type TypeAmazonBedrockBrowsersApi,
} from "./type-amazon-bedrock-browsers-api.js";

export type BedrockAgentcoreControlBrowserEnterprisePolicy = {
  /** Exactly one member is set. */
  location: BedrockAgentcoreControlResourceLocation;
  /** The type of browser enterprise policy. Available values are MANAGED and RECOMMENDED. */
  type?: TypeAmazonBedrockBrowsersApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlBrowserEnterprisePolicySchema: Schema<BedrockAgentcoreControlBrowserEnterprisePolicy> =
  s.object<BedrockAgentcoreControlBrowserEnterprisePolicy>(
    {
      location: bedrockAgentcoreControlResourceLocationSchema,
      type: s.optional(s.lazy(() => typeAmazonBedrockBrowsersApiSchema)),
    },
    { additionalProperties: s.json() },
  );
