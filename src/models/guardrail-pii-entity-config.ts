import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionGuardrailPiiEntityConfigSchema,
  type ActionGuardrailPiiEntityConfig,
} from "./action-guardrail-pii-entity-config.js";
import {
  inputActionGuardrailPiiEntityConfigSchema,
  type InputActionGuardrailPiiEntityConfig,
} from "./input-action-guardrail-pii-entity-config.js";
import {
  outputActionGuardrailPiiEntityConfigSchema,
  type OutputActionGuardrailPiiEntityConfig,
} from "./output-action-guardrail-pii-entity-config.js";
import {
  typeGuardrailPiiEntityConfigSchema,
  type TypeGuardrailPiiEntityConfig,
} from "./type-guardrail-pii-entity-config.js";

export type GuardrailPiiEntityConfig = {
  /**
   * Configure guardrail type when the PII entity is detected. The following PIIs are used to block
   * or mask sensitive information: General ADDRESS A physical address, such as "100 Main Street,
   * Anytown, USA" or "Suite #12, Building 123". An address can include information such as the
   * street, building, location, city, state, country, county, zip code, precinct, and neighborhood.
   * AGE An individual's age, including the quantity and unit of time. For example, in the phrase "I
   * am 40 years old," Guardrails recognizes "40 years" as an age. NAME An individual's name. This
   * entity type does not include titles
   */
  type: TypeGuardrailPiiEntityConfig;
  /** Configure guardrail action when the PII entity is detected. */
  action: ActionGuardrailPiiEntityConfig;
  /**
   * Specifies the action to take when harmful content is detected in the input. Supported values
   * include: BLOCK – Block the content and replace it with blocked messaging. ANONYMIZE – Mask the
   * content and replace it with identifier tags. NONE – Take no action but return detection
   * information in the trace response.
   */
  inputAction?: InputActionGuardrailPiiEntityConfig;
  /**
   * Specifies the action to take when harmful content is detected in the output. Supported values
   * include: BLOCK – Block the content and replace it with blocked messaging. ANONYMIZE – Mask the
   * content and replace it with identifier tags. NONE – Take no action but return detection
   * information in the trace response.
   */
  outputAction?: OutputActionGuardrailPiiEntityConfig;
  /**
   * Specifies whether to enable guardrail evaluation on the input. When disabled, you aren't
   * charged for the evaluation. The evaluation doesn't appear in the response.
   */
  inputEnabled?: boolean;
  /**
   * Specifies whether to enable guardrail evaluation on the output. When disabled, you aren't
   * charged for the evaluation. The evaluation doesn't appear in the response.
   */
  outputEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailPiiEntityConfigSchema: Schema<GuardrailPiiEntityConfig> =
  s.object<GuardrailPiiEntityConfig>(
    {
      type: typeGuardrailPiiEntityConfigSchema,
      action: actionGuardrailPiiEntityConfigSchema,
      inputAction: s.optional(s.lazy(() => inputActionGuardrailPiiEntityConfigSchema)),
      outputAction: s.optional(s.lazy(() => outputActionGuardrailPiiEntityConfigSchema)),
      inputEnabled: s.optional(s.boolean()),
      outputEnabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
