import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesResetTokenVaultKeyMaterialRequest = {
  /**
   * The unique identifier of the token vault to reset. To reset your account's default token vault,
   * specify default.
   */
  tokenVaultId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesResetTokenVaultKeyMaterialRequestSchema: Schema<IdentitiesResetTokenVaultKeyMaterialRequest> =
  s.object<IdentitiesResetTokenVaultKeyMaterialRequest>(
    {
      tokenVaultId: s.string(),
    },
    { additionalProperties: s.json() },
  );
