import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updatedDescriptionSchema, type UpdatedDescription } from "./updated-description.js";

export type PolicyEnginesRequestUpdatePolicyEngine = {
  description?: UpdatedDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyEnginesRequestUpdatePolicyEngineSchema: Schema<PolicyEnginesRequestUpdatePolicyEngine> =
  s.object<PolicyEnginesRequestUpdatePolicyEngine>(
    {
      description: s.optional(s.lazy(() => updatedDescriptionSchema)),
    },
    { additionalProperties: s.json() },
  );
