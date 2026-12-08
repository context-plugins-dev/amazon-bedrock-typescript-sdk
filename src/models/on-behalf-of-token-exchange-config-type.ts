import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  grantTypeAmazonBedrockIdentitiesApiSchema,
  type GrantTypeAmazonBedrockIdentitiesApi,
} from "./grant-type-amazon-bedrock-identities-api.js";
import {
  onBehalfOfAuthenticationConfigSchema,
  type OnBehalfOfAuthenticationConfig,
} from "./on-behalf-of-authentication-config.js";
import {
  tokenExchangeGrantTypeConfigTypeSchema,
  type TokenExchangeGrantTypeConfigType,
} from "./token-exchange-grant-type-config-type.js";

export type OnBehalfOfTokenExchangeConfigType = {
  /** The grant type for the on-behalf-of token exchange. */
  grantType: GrantTypeAmazonBedrockIdentitiesApi;
  tokenExchangeGrantTypeConfig?: TokenExchangeGrantTypeConfigType;
  onBehalfOfAuthenticationConfig?: OnBehalfOfAuthenticationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const onBehalfOfTokenExchangeConfigTypeSchema: Schema<OnBehalfOfTokenExchangeConfigType> =
  s.object<OnBehalfOfTokenExchangeConfigType>(
    {
      grantType: grantTypeAmazonBedrockIdentitiesApiSchema,
      tokenExchangeGrantTypeConfig: s.optional(s.lazy(() => tokenExchangeGrantTypeConfigTypeSchema)),
      onBehalfOfAuthenticationConfig: s.optional(s.lazy(() => onBehalfOfAuthenticationConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
