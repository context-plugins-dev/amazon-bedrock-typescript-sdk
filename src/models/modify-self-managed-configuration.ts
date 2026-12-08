import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modifyInvocationConfigurationInputSchema,
  type ModifyInvocationConfigurationInput,
} from "./modify-invocation-configuration-input.js";
import { triggerConditionInputSchema, type TriggerConditionInput } from "./trigger-condition-input.js";

export type ModifySelfManagedConfiguration = {
  /** The updated list of conditions that trigger memory processing. */
  triggerConditions?: TriggerConditionInput[];
  invocationConfiguration?: ModifyInvocationConfigurationInput;
  /** The updated number of historical messages to include in processing context. */
  historicalContextWindowSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifySelfManagedConfigurationSchema: Schema<ModifySelfManagedConfiguration> =
  s.object<ModifySelfManagedConfiguration>(
    {
      triggerConditions: s.optional(s.array(s.lazy(() => triggerConditionInputSchema))),
      invocationConfiguration: s.optional(s.lazy(() => modifyInvocationConfigurationInputSchema)),
      historicalContextWindowSize: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
