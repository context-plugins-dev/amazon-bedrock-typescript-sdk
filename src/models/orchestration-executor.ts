import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type OrchestrationExecutor = {
  /**
   * The Amazon Resource Name (ARN) of the Lambda function containing the business logic that is
   * carried out upon invoking the action.
   */
  lambda?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orchestrationExecutorSchema: Schema<OrchestrationExecutor> = s.object<OrchestrationExecutor>(
  {
    lambda: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
