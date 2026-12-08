import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  coinbaseCdpRotationTargetsSchema,
  type CoinbaseCdpRotationTargets,
} from "./coinbase-cdp-rotation-targets.js";

/** Exactly one member is set. */
export type CredentialRotationConfig = {
  coinbaseCdp?: CoinbaseCdpRotationTargets;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const credentialRotationConfigSchema: Schema<CredentialRotationConfig> =
  s.object<CredentialRotationConfig>(
    {
      coinbaseCdp: s.optional(s.lazy(() => coinbaseCdpRotationTargetsSchema)),
      _keysMap: {
        coinbaseCdp: "coinbaseCDP",
      },
    },
    { additionalProperties: s.json() },
  );
