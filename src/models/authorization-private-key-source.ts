import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source type of the authorization private key. Either MANAGED if the secret is managed by the
 * service, or EXTERNAL if managed by the user in Amazon Web Services Secrets Manager.
 */
export const AuthorizationPrivateKeySource = {
  Managed: "MANAGED",
  External: "EXTERNAL",
} as const;
export type AuthorizationPrivateKeySource =
  | (typeof AuthorizationPrivateKeySource)[keyof typeof AuthorizationPrivateKeySource]
  | (string & {});

export const authorizationPrivateKeySourceSchema: EnumSchema<AuthorizationPrivateKeySource> =
  s.enumOf<AuthorizationPrivateKeySource>(AuthorizationPrivateKeySource);
