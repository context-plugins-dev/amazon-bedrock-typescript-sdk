import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the created payment connector. */
export const TypeAmazonBedrockConnectorsApi = {
  CoinbaseCdp: "CoinbaseCDP",
  StripePrivy: "StripePrivy",
} as const;
export type TypeAmazonBedrockConnectorsApi =
  | (typeof TypeAmazonBedrockConnectorsApi)[keyof typeof TypeAmazonBedrockConnectorsApi]
  | (string & {});

export const typeAmazonBedrockConnectorsApiSchema: EnumSchema<TypeAmazonBedrockConnectorsApi> =
  s.enumOf<TypeAmazonBedrockConnectorsApi>(TypeAmazonBedrockConnectorsApi);
