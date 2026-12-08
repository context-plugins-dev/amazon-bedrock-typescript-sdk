import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessSlidingWindowConfiguration = {
  /** The number of recent messages to retain in the context window. */
  messagesCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessSlidingWindowConfigurationSchema: Schema<HarnessSlidingWindowConfiguration> =
  s.object<HarnessSlidingWindowConfiguration>(
    {
      messagesCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
