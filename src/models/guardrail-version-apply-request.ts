import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { guardrailContentBlockSchema, type GuardrailContentBlock } from "./guardrail-content-block.js";
import { outputScopeSchema, type OutputScope } from "./output-scope.js";
import {
  sourceGuardrailVersionApplyRequestSchema,
  type SourceGuardrailVersionApplyRequest,
} from "./source-guardrail-version-apply-request.js";

export type GuardrailVersionApplyRequest = {
  /** The source of data used in the request to apply the guardrail. */
  source: SourceGuardrailVersionApplyRequest;
  /** The content details used in the request to apply the guardrail. */
  content: GuardrailContentBlock[];
  /**
   * Specifies the scope of the output that you get in the response. Set to FULL to return the
   * entire output, including any detected and non-detected entries in the response for enhanced
   * debugging. Note that the full output scope doesn't apply to word filters or regex in sensitive
   * information filters. It does apply to all other filtering policies, including sensitive
   * information with filters that can detect personally identifiable information (PII).
   */
  outputScope?: OutputScope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailVersionApplyRequestSchema: Schema<GuardrailVersionApplyRequest> =
  s.object<GuardrailVersionApplyRequest>(
    {
      source: sourceGuardrailVersionApplyRequestSchema,
      content: s.array(s.lazy(() => guardrailContentBlockSchema)),
      outputScope: s.optional(s.lazy(() => outputScopeSchema)),
    },
    { additionalProperties: s.json() },
  );
