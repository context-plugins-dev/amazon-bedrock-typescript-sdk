import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type RequestHeaderConfiguration = {
  /** A list of HTTP request headers that are allowed to be passed through to the runtime. */
  requestHeaderAllowlist?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestHeaderConfigurationSchema: Schema<RequestHeaderConfiguration> =
  s.object<RequestHeaderConfiguration>(
    {
      requestHeaderAllowlist: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
