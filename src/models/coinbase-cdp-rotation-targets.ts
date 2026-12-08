import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  secretAmazonBedrockOperationsApiSchema,
  type SecretAmazonBedrockOperationsApi,
} from "./secret-amazon-bedrock-operations-api.js";

export type CoinbaseCdpRotationTargets = {
  /**
   * The secrets to rotate. Specify at least one value. Each secret that you specify is rotated
   * independently. API_KEY - The API key that the payment connector uses to call Coinbase CDP.
   * Rotate it as routine maintenance, or if you suspect that it is compromised. WALLET_SECRET - The
   * wallet secret that signs transactions. Rotate it only if it is lost or compromised. Coinbase
   * CDP allows one wallet secret per project, so it is replaced in place and signing can be briefly
   * interrupted.
   */
  secrets: SecretAmazonBedrockOperationsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coinbaseCdpRotationTargetsSchema: Schema<CoinbaseCdpRotationTargets> =
  s.object<CoinbaseCdpRotationTargets>(
    {
      secrets: s.array(s.lazy(() => secretAmazonBedrockOperationsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
