import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputTagsSchema, type InputTags } from "./input-tags.js";
import { modelEnforcementSchema, type ModelEnforcement } from "./model-enforcement.js";
import {
  selectiveContentGuardingSchema,
  type SelectiveContentGuarding,
} from "./selective-content-guarding.js";

export type AccountEnforcedGuardrailOutputConfiguration = {
  /** Unique ID for the account enforced configuration. */
  configId?: string;
  /** ARN representation for the guardrail. */
  guardrailArn?: string;
  /** Unique ID for the guardrail. */
  guardrailId?: string;
  /** Whether to honor or ignore input tags at runtime. */
  inputTags?: InputTags;
  selectiveContentGuarding?: SelectiveContentGuarding;
  /** Numerical guardrail version. */
  guardrailVersion?: string;
  /** Timestamp. */
  createdAt?: Date;
  /** The ARN of the role used to update the configuration. */
  createdBy?: string;
  /** Timestamp. */
  updatedAt?: Date;
  /** The ARN of the role used to update the configuration. */
  updatedBy?: string;
  /** Configuration owner type. */
  owner?: string;
  modelEnforcement?: ModelEnforcement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountEnforcedGuardrailOutputConfigurationSchema: Schema<AccountEnforcedGuardrailOutputConfiguration> =
  s.object<AccountEnforcedGuardrailOutputConfiguration>(
    {
      configId: s.optional(s.string()),
      guardrailArn: s.optional(s.string()),
      guardrailId: s.optional(s.string()),
      inputTags: s.optional(s.lazy(() => inputTagsSchema)),
      selectiveContentGuarding: s.optional(s.lazy(() => selectiveContentGuardingSchema)),
      guardrailVersion: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      createdBy: s.optional(s.string()),
      updatedAt: s.optional(s.dateTime()),
      updatedBy: s.optional(s.string()),
      owner: s.optional(s.string()),
      modelEnforcement: s.optional(s.lazy(() => modelEnforcementSchema)),
    },
    { additionalProperties: s.json() },
  );
