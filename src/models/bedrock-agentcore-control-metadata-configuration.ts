import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentcoreControlMetadataConfiguration = {
  /**
   * A list of HTTP headers that are allowed to be propagated from incoming client requests to the
   * target.
   */
  allowedRequestHeaders?: string[];
  /**
   * A list of URL query parameters that are allowed to be propagated from incoming gateway URL to
   * the target.
   */
  allowedQueryParameters?: string[];
  /**
   * A list of HTTP headers that are allowed to be propagated from the target response back to the
   * client.
   */
  allowedResponseHeaders?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlMetadataConfigurationSchema: Schema<BedrockAgentcoreControlMetadataConfiguration> =
  s.object<BedrockAgentcoreControlMetadataConfiguration>(
    {
      allowedRequestHeaders: s.optional(s.array(s.string())),
      allowedQueryParameters: s.optional(s.array(s.string())),
      allowedResponseHeaders: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
