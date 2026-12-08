import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modeAmazonBedrockRulesApiSchema,
  type ModeAmazonBedrockRulesApi,
} from "./mode-amazon-bedrock-rules-api.js";

export type CircuitBreakerConfiguration = {
  /**
   * Specifies whether you want the circuit breaker turned on. To turn it off, set this value to
   * DISABLED. The default is ENABLED.
   */
  mode?: ModeAmazonBedrockRulesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const circuitBreakerConfigurationSchema: Schema<CircuitBreakerConfiguration> =
  s.object<CircuitBreakerConfiguration>(
    {
      mode: s.optional(s.lazy(() => modeAmazonBedrockRulesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
