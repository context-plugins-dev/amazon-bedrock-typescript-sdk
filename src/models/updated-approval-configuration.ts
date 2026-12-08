import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvalConfigurationSchema, type ApprovalConfiguration } from "./approval-configuration.js";

export type UpdatedApprovalConfiguration = {
  optionalValue?: ApprovalConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedApprovalConfigurationSchema: Schema<UpdatedApprovalConfiguration> =
  s.object<UpdatedApprovalConfiguration>(
    {
      optionalValue: s.optional(s.lazy(() => approvalConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
