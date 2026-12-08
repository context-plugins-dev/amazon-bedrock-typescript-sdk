import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  invocationConfigurationInputSchema,
  type InvocationConfigurationInput,
} from "./invocation-configuration-input.js";
import { triggerConditionInputSchema, type TriggerConditionInput } from "./trigger-condition-input.js";

export type SelfManagedConfigurationInput = {
  /** A list of conditions that trigger memory processing. */
  triggerConditions?: TriggerConditionInput[];
  invocationConfiguration: InvocationConfigurationInput;
  /** Number of historical messages to include in processing context. */
  historicalContextWindowSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const selfManagedConfigurationInputSchema: Schema<SelfManagedConfigurationInput> =
  s.object<SelfManagedConfigurationInput>(
    {
      triggerConditions: s.optional(s.array(s.lazy(() => triggerConditionInputSchema))),
      invocationConfiguration: invocationConfigurationInputSchema,
      historicalContextWindowSize: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
