import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { confirmationStateSchema, type ConfirmationState } from "./confirmation-state.js";
import { contentBodySchema, type ContentBody } from "./content-body.js";
import { responseStateSchema, type ResponseState } from "./response-state.js";

export type ApiResultModel = {
  /** The action group that the API operation belongs to. */
  actionGroup: string;
  /** The HTTP method for the API operation. */
  httpMethod?: string;
  /** The path to the API operation. */
  apiPath?: string;
  /** Controls the API operations or functions to invoke based on the user confirmation. */
  confirmationState?: ConfirmationState;
  /**
   * Controls the final response state returned to end user when API/Function execution failed. When
   * this state is FAILURE, the request would fail with dependency failure exception. When this
   * state is REPROMPT, the API/function response will be sent to model for re-prompt
   */
  responseState?: ResponseState;
  /** http status code from API execution response (for example: 200, 400, 500). */
  httpStatusCode?: number;
  /**
   * The response body from the API operation. The key of the object is the content type (currently,
   * only TEXT is supported). The response may be returned directly or from the Lambda function.
   */
  responseBody?: Record<string, ContentBody>;
  /** The agent's ID. */
  agentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResultModelSchema: Schema<ApiResultModel> = s.object<ApiResultModel>(
  {
    actionGroup: s.string(),
    httpMethod: s.optional(s.string()),
    apiPath: s.optional(s.string()),
    confirmationState: s.optional(s.lazy(() => confirmationStateSchema)),
    responseState: s.optional(s.lazy(() => responseStateSchema)),
    httpStatusCode: s.optional(s.int()),
    responseBody: s.optional(
      s.record(
        s.string(),
        s.lazy(() => contentBodySchema),
      ),
    ),
    agentId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
