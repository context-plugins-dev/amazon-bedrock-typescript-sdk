import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesGetTokenVaultRequest = {
  /** The unique identifier of the token vault to retrieve. */
  tokenVaultId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesGetTokenVaultRequestSchema: Schema<IdentitiesGetTokenVaultRequest> =
  s.object<IdentitiesGetTokenVaultRequest>(
    {
      tokenVaultId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
