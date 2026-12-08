import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { privateEndpointSchema, type PrivateEndpoint } from "./private-endpoint.js";

export type PrivateEndpointOverride = {
  /** The domain to override with a private endpoint. */
  domain: string;
  /** Exactly one member is set. */
  privateEndpoint: PrivateEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateEndpointOverrideSchema: Schema<PrivateEndpointOverride> =
  s.object<PrivateEndpointOverride>(
    {
      domain: s.string(),
      privateEndpoint: privateEndpointSchema,
    },
    { additionalProperties: s.json() },
  );
