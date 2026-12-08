import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invocationConfigurationSchema, type InvocationConfiguration } from "./invocation-configuration.js";
import { triggerConditionSchema, type TriggerCondition } from "./trigger-condition.js";

export type SelfManagedConfiguration = {
  /** A list of conditions that trigger memory processing. */
  triggerConditions: TriggerCondition[];
  invocationConfiguration: InvocationConfiguration;
  /** The number of historical messages to include in processing context. */
  historicalContextWindowSize: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const selfManagedConfigurationSchema: Schema<SelfManagedConfiguration> =
  s.object<SelfManagedConfiguration>(
    {
      triggerConditions: s.array(s.lazy(() => triggerConditionSchema)),
      invocationConfiguration: invocationConfigurationSchema,
      historicalContextWindowSize: s.int(),
    },
    { additionalProperties: s.json() },
  );
