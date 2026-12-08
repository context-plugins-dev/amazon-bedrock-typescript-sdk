import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  oauth2AuthorizationServerMetadataSchema,
  type Oauth2AuthorizationServerMetadata,
} from "./oauth2-authorization-server-metadata.js";

/** Exactly one member is set. */
export type Oauth2Discovery = {
  /** The discovery URL for the OAuth2 provider. */
  discoveryUrl?: string;
  authorizationServerMetadata?: Oauth2AuthorizationServerMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oauth2DiscoverySchema: Schema<Oauth2Discovery> = s.object<Oauth2Discovery>(
  {
    discoveryUrl: s.optional(s.string()),
    authorizationServerMetadata: s.optional(s.lazy(() => oauth2AuthorizationServerMetadataSchema)),
  },
  { additionalProperties: s.json() },
);
