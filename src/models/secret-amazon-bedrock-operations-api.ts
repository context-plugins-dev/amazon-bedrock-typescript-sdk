import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SecretAmazonBedrockOperationsApi = {
  ApiKey: "API_KEY",
  WalletSecret: "WALLET_SECRET",
} as const;
export type SecretAmazonBedrockOperationsApi =
  | (typeof SecretAmazonBedrockOperationsApi)[keyof typeof SecretAmazonBedrockOperationsApi]
  | (string & {});

export const secretAmazonBedrockOperationsApiSchema: EnumSchema<SecretAmazonBedrockOperationsApi> =
  s.enumOf<SecretAmazonBedrockOperationsApi>(SecretAmazonBedrockOperationsApi);
