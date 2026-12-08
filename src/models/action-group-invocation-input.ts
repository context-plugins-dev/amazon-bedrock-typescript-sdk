import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionTypeSchema, type ExecutionType } from "./execution-type.js";
import { parameterSchema, type Parameter } from "./parameter.js";
import { requestBodyModelSchema, type RequestBodyModel } from "./request-body-model.js";

export type ActionGroupInvocationInput = {
  /** The name of the action group. */
  actionGroupName?: string;
  /** The API method being used, based off the action group. */
  verb?: string;
  /** The path to the API to call, based off the action group. */
  apiPath?: string;
  /** The parameters in the Lambda input event. */
  parameters?: Parameter[];
  requestBody?: RequestBodyModel;
  /** The function in the action group to call. */
  function?: string;
  /**
   * How fulfillment of the action is handled. For more information, see Handling fulfillment of the
   * action.
   */
  executionType?: ExecutionType;
  /**
   * The unique identifier of the invocation. Only returned if the executionType is RETURN_CONTROL.
   */
  invocationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGroupInvocationInputSchema: Schema<ActionGroupInvocationInput> =
  s.object<ActionGroupInvocationInput>(
    {
      actionGroupName: s.optional(s.string()),
      verb: s.optional(s.string()),
      apiPath: s.optional(s.string()),
      parameters: s.optional(s.array(s.lazy(() => parameterSchema))),
      requestBody: s.optional(s.lazy(() => requestBodyModelSchema)),
      function: s.optional(s.string()),
      executionType: s.optional(s.lazy(() => executionTypeSchema)),
      invocationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
