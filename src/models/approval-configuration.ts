import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApprovalConfiguration = {
  /**
   * Whether registry records are auto-approved. When set to true, records are automatically
   * approved upon creation. When set to false (the default), records require explicit approval for
   * security purposes.
   */
  autoApproval?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const approvalConfigurationSchema: Schema<ApprovalConfiguration> = s.object<ApprovalConfiguration>(
  {
    autoApproval: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
