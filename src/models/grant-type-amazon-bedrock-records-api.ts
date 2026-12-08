import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The OAuth grant type. Currently only CLIENT_CREDENTIALS is supported. */
export const GrantTypeAmazonBedrockRecordsApi = {
  ClientCredentials: "CLIENT_CREDENTIALS",
} as const;
export type GrantTypeAmazonBedrockRecordsApi =
  | (typeof GrantTypeAmazonBedrockRecordsApi)[keyof typeof GrantTypeAmazonBedrockRecordsApi]
  | (string & {});

export const grantTypeAmazonBedrockRecordsApiSchema: EnumSchema<GrantTypeAmazonBedrockRecordsApi> =
  s.enumOf<GrantTypeAmazonBedrockRecordsApi>(GrantTypeAmazonBedrockRecordsApi);
