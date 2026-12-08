import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source type of the app secret. Either MANAGED if the secret is managed by the service, or
 * EXTERNAL if managed by the user in Amazon Web Services Secrets Manager.
 */
export const AppSecretSource = {
  Managed: "MANAGED",
  External: "EXTERNAL",
} as const;
export type AppSecretSource = (typeof AppSecretSource)[keyof typeof AppSecretSource] | (string & {});

export const appSecretSourceSchema: EnumSchema<AppSecretSource> = s.enumOf<AppSecretSource>(AppSecretSource);
