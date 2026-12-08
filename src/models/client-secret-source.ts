import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source type of the client secret for the Atlassian OAuth2 provider. Use MANAGED if the secret
 * is managed by the service, or EXTERNAL if you manage the secret yourself in Amazon Web Services
 * Secrets Manager.
 */
export const ClientSecretSource = {
  Managed: "MANAGED",
  External: "EXTERNAL",
} as const;
export type ClientSecretSource = (typeof ClientSecretSource)[keyof typeof ClientSecretSource] | (string & {});

export const clientSecretSourceSchema: EnumSchema<ClientSecretSource> =
  s.enumOf<ClientSecretSource>(ClientSecretSource);
