import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The algorithm used to sign the JWT client assertion. Valid values are RS256, PS256, and ES256.
 */
export const SigningAlgorithm = {
  Rs256: "RS256",
  Ps256: "PS256",
  Es256: "ES256",
} as const;
export type SigningAlgorithm = (typeof SigningAlgorithm)[keyof typeof SigningAlgorithm] | (string & {});

export const signingAlgorithmSchema: EnumSchema<SigningAlgorithm> =
  s.enumOf<SigningAlgorithm>(SigningAlgorithm);
