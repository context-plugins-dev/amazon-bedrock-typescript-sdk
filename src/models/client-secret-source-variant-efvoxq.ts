import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source type of the client secret. Either MANAGED if the secret is managed by the service, or
 * EXTERNAL if managed by the user in Amazon Web Services Secrets Manager.
 */
export const ClientSecretSourceVariantEfvoxq = {
  Managed: "MANAGED",
  External: "EXTERNAL",
} as const;
export type ClientSecretSourceVariantEfvoxq =
  | (typeof ClientSecretSourceVariantEfvoxq)[keyof typeof ClientSecretSourceVariantEfvoxq]
  | (string & {});

export const clientSecretSourceVariantEfvoxqSchema: EnumSchema<ClientSecretSourceVariantEfvoxq> =
  s.enumOf<ClientSecretSourceVariantEfvoxq>(ClientSecretSourceVariantEfvoxq);
