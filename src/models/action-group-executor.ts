import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customControlSchema, type CustomControl } from "./custom-control.js";

/** Exactly one member is set. */
export type ActionGroupExecutor = {
  /**
   * The Amazon Resource Name (ARN) of the Lambda function containing the business logic that is
   * carried out upon invoking the action.
   */
  lambda?: string;
  /**
   * To return the action group invocation results directly in the InvokeAgent response, specify
   * RETURN_CONTROL.
   */
  customControl?: CustomControl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGroupExecutorSchema: Schema<ActionGroupExecutor> = s.object<ActionGroupExecutor>(
  {
    lambda: s.optional(s.string()),
    customControl: s.optional(s.lazy(() => customControlSchema)),
  },
  { additionalProperties: s.json() },
);
