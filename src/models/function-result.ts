import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  confirmationStateFunctionResultSchema,
  type ConfirmationStateFunctionResult,
} from "./confirmation-state-function-result.js";
import { contentBodySchema, type ContentBody } from "./content-body.js";
import { responseStateSchema, type ResponseState } from "./response-state.js";

export type FunctionResult = {
  /** The action group that the function belongs to. */
  actionGroup: string;
  /** Contains the user confirmation information about the function that was called. */
  confirmationState?: ConfirmationStateFunctionResult;
  /** The name of the function that was called. */
  function?: string;
  /**
   * The response from the function call using the parameters. The response might be returned
   * directly or from the Lambda function. Specify TEXT or IMAGES. The key of the object is the
   * content type. You can only specify one type. If you specify IMAGES, you can specify only one
   * image. You can specify images only when the function in the returnControlInvocationResults is a
   * computer use action. For more information, see Configure an Amazon Bedrock Agent to complete
   * tasks with computer use tools.
   */
  responseBody?: Record<string, ContentBody>;
  /**
   * Controls the final response state returned to end user when API/Function execution failed. When
   * this state is FAILURE, the request would fail with dependency failure exception. When this
   * state is REPROMPT, the API/function response will be sent to model for re-prompt
   */
  responseState?: ResponseState;
  /** The agent's ID. */
  agentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const functionResultSchema: Schema<FunctionResult> = s.object<FunctionResult>(
  {
    actionGroup: s.string(),
    confirmationState: s.optional(s.lazy(() => confirmationStateFunctionResultSchema)),
    function: s.optional(s.string()),
    responseBody: s.optional(
      s.record(
        s.string(),
        s.lazy(() => contentBodySchema),
      ),
    ),
    responseState: s.optional(s.lazy(() => responseStateSchema)),
    agentId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
