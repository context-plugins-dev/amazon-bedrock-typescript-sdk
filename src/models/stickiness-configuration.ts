import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StickinessConfiguration = {
  /**
   * The expression that identifies where to extract the session identifier from the request (for
   * example, $context.header.x-session-id).
   */
  identifier: string;
  /**
   * The session stickiness timeout, in seconds. After this duration of inactivity, the session
   * affinity expires. Valid values range from 1 to 86400.
   */
  timeout?: number;
  /**
   * Additional headers to include in session affinity routing. When set, requests are only
   * considered part of the same session if both the identifier and all composite identifier values
   * match.
   */
  compositeIdentifier?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stickinessConfigurationSchema: Schema<StickinessConfiguration> =
  s.object<StickinessConfiguration>(
    {
      identifier: s.string(),
      timeout: s.optional(s.int()),
      compositeIdentifier: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
