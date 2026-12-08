import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The location of the API key credential. This field specifies where in the request the API key
 * should be placed.
 */
export const CredentialLocation = {
  Header: "HEADER",
  QueryParameter: "QUERY_PARAMETER",
} as const;
export type CredentialLocation = (typeof CredentialLocation)[keyof typeof CredentialLocation] | (string & {});

export const credentialLocationSchema: EnumSchema<CredentialLocation> =
  s.enumOf<CredentialLocation>(CredentialLocation);
