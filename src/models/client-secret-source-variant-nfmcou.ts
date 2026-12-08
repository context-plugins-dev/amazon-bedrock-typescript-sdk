import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source type of the client secret. Use MANAGED if the secret is managed by the service, or
 * EXTERNAL if you manage the secret yourself in Amazon Web Services Secrets Manager.
 */
export const ClientSecretSourceVariantNfmcou = {
  Managed: "MANAGED",
  External: "EXTERNAL",
} as const;
export type ClientSecretSourceVariantNfmcou =
  | (typeof ClientSecretSourceVariantNfmcou)[keyof typeof ClientSecretSourceVariantNfmcou]
  | (string & {});

export const clientSecretSourceVariantNfmcouSchema: EnumSchema<ClientSecretSourceVariantNfmcou> =
  s.enumOf<ClientSecretSourceVariantNfmcou>(ClientSecretSourceVariantNfmcou);
