import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls the final response state returned to end user when API/Function execution failed. When
 * this state is FAILURE, the request would fail with dependency failure exception. When this state
 * is REPROMPT, the API/function response will be sent to model for re-prompt
 */
export const ResponseState = {
  Failure: "FAILURE",
  Reprompt: "REPROMPT",
} as const;
export type ResponseState = (typeof ResponseState)[keyof typeof ResponseState] | (string & {});

export const responseStateSchema: EnumSchema<ResponseState> = s.enumOf<ResponseState>(ResponseState);
