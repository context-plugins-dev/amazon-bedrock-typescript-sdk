import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionGroupStateSchema, type ActionGroupState } from "./action-group-state.js";

export type ActionGroupSummary = {
  /** The unique identifier of the action group. */
  actionGroupId: string;
  /** The name of the action group. */
  actionGroupName: string;
  /**
   * Specifies whether the action group is available for the agent to invoke or not when sending an
   * InvokeAgent request.
   */
  actionGroupState: ActionGroupState;
  /** The description of the action group. */
  description?: string;
  /** The time at which the action group was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGroupSummarySchema: Schema<ActionGroupSummary> = s.object<ActionGroupSummary>(
  {
    actionGroupId: s.string(),
    actionGroupName: s.string(),
    actionGroupState: actionGroupStateSchema,
    description: s.optional(s.string()),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
