import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureModeSchema, type FailureMode } from "./failure-mode.js";

export type WafConfiguration = {
  /**
   * The failure mode that determines how the gateway handles requests when Amazon Web Services WAF
   * is unreachable or times out. Valid values include: FAIL_CLOSE - The gateway blocks requests
   * when Amazon Web Services WAF cannot be evaluated. FAIL_OPEN - The gateway allows requests when
   * Amazon Web Services WAF cannot be evaluated.
   */
  failureMode?: FailureMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wafConfigurationSchema: Schema<WafConfiguration> = s.object<WafConfiguration>(
  {
    failureMode: s.optional(s.lazy(() => failureModeSchema)),
  },
  { additionalProperties: s.json() },
);
