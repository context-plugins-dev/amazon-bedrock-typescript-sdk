import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorAmazonBedrockRulesApiSchema,
  type ErrorAmazonBedrockRulesApi,
} from "./error-amazon-bedrock-rules-api.js";

export type FallbackTriggers = {
  /**
   * The HTTP status codes returned by the target that trigger a fallback. You can specify the
   * following: An exact status code – A three-digit code, such as 429. A class of status codes –
   * The first digit followed by XX, such as 5XX, which matches every code from 500 to 599. Only 4XX
   * and 5XX codes are supported. Throttling by the gateway itself doesn't trigger a fallback.
   */
  statusCodes?: string[];
  /**
   * The errors that trigger a fallback. You can specify the following: CONNECTION_ERROR – The
   * gateway couldn't connect to the target because the connection was refused, reset, or timed out.
   * The request didn't reach the target. FIRST_BYTE_TIMEOUT – The target accepted the connection
   * but didn't return the first byte of the response within firstByteTimeoutMilliseconds. The
   * gateway abandons the request before any of the response reaches you. UNROUTABLE – The gateway
   * couldn't route the request to the target, for example because the target doesn't exist or
   * doesn't support the request path. These errors
   */
  errors?: ErrorAmazonBedrockRulesApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fallbackTriggersSchema: Schema<FallbackTriggers> = s.object<FallbackTriggers>(
  {
    statusCodes: s.optional(s.array(s.string())),
    errors: s.optional(s.array(s.lazy(() => errorAmazonBedrockRulesApiSchema))),
  },
  { additionalProperties: s.json() },
);
